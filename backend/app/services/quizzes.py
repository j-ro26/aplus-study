import json
from dataclasses import dataclass, field
from functools import cache
from pathlib import Path

from pydantic import BaseModel

from app.config import CONTENT_DIR, MISSED_REVIEW_ID, MISSED_REVIEW_SIZE, PRACTICE_EXAM_LENGTHS

# The same quiz files the frontend uses. The server reads them so it can grade answers
# itself instead of trusting a score sent by the browser.
#
# Every question has a "reference" that is unique across all quizzes: "<quiz id>:<question id>",
# e.g. "core1-2-01:q3". Attempts store these references so a saved quiz can be shown again later.


class Question(BaseModel):
    id: str
    type: str
    prompt: str
    choices: list[str]
    answer: int
    explanation: str
    lessonId: str | None = None  # domain review questions: the lesson this question tests


class Quiz(BaseModel):
    """A lesson quiz: <lesson>.quiz.json"""

    lessonId: str  # camelCase to match the JSON files
    questions: list[Question]


class DomainReview(BaseModel):
    """A bigger end-of-domain quiz: domain-review.json in the domain's folder."""

    id: str  # e.g. "core1-2-review"
    title: str
    fromLessons: int  # how many extra questions to draw at random from the domain's lesson quizzes
    questions: list[Question]  # questions written just for the review, always asked


@dataclass
class Pool:
    """A group of questions to draw from at random: exactly `pick` of them are asked."""

    questions: dict[str, Question]  # reference → question
    pick: int


@dataclass
class QuizSpec:
    """Which questions one quiz may ask.

    Every `required` question is always asked, plus exactly `pick` questions from each pool.
    - A lesson quiz has only required questions.
    - A domain review also has one pool: the questions from its domain's lessons.
    - A practice exam has no required questions and one pool per domain, sized by the domain's
      share of the real exam.
    - The missed-questions review sets `max_questions` instead: it may ask any 1 to max_questions
      questions from its pool (every question there is), so pool `pick` counts are ignored.
    """

    quiz_id: str
    required: dict[str, Question]  # reference → question
    pools: list[Pool] = field(default_factory=list)
    max_questions: int = 0


class QuestionSetError(ValueError):
    """The browser asked to grade a set of questions this quiz doesn't allow."""


def question_ref(quiz_id: str, question_id: str) -> str:
    return f"{quiz_id}:{question_id}"


def _refs(quiz_id: str, questions: list[Question]) -> dict[str, Question]:
    return {question_ref(quiz_id, q.id): q for q in questions}


@cache  # read the files once, then reuse the result
def load_quiz_specs(content_dir: Path = CONTENT_DIR) -> dict[str, QuizSpec]:
    """Return every quiz (lesson quizzes and domain reviews), keyed by quiz id."""
    specs: dict[str, QuizSpec] = {}
    lesson_pools: dict[Path, dict[str, Question]] = {}  # domain folder → all its lesson questions

    for path in content_dir.rglob("*.quiz.json"):
        quiz = Quiz.model_validate(json.loads(path.read_text(encoding="utf-8")))
        questions = _refs(quiz.lessonId, quiz.questions)
        specs[quiz.lessonId] = QuizSpec(quiz_id=quiz.lessonId, required=questions)
        lesson_pools.setdefault(path.parent, {}).update(questions)

    # Every question in a domain folder (lessons and review), for the practice exams
    domain_questions: dict[Path, dict[str, Question]] = {
        folder: dict(questions) for folder, questions in lesson_pools.items()
    }

    for path in content_dir.rglob("domain-review.json"):
        review = DomainReview.model_validate(json.loads(path.read_text(encoding="utf-8")))
        pool = lesson_pools.get(path.parent, {})
        own = _refs(review.id, review.questions)
        specs[review.id] = QuizSpec(
            quiz_id=review.id,
            required=own,
            pools=[Pool(questions=pool, pick=min(review.fromLessons, len(pool)))],
        )
        domain_questions.setdefault(path.parent, {}).update(own)

    specs.update(_practice_exam_specs(content_dir, domain_questions))

    every_question = {ref: q for qs in domain_questions.values() for ref, q in qs.items()}
    specs[MISSED_REVIEW_ID] = QuizSpec(
        quiz_id=MISSED_REVIEW_ID,
        required={},
        pools=[Pool(questions=every_question, pick=0)],
        max_questions=MISSED_REVIEW_SIZE,
    )
    return specs


def split_by_weight(total: int, weights: list[int]) -> list[int]:
    """Share `total` questions between domains in proportion to their weights.

    Uses the "largest remainder" method so the counts always add up to `total`:
    give each domain the whole part of its share, then hand the leftover questions to the
    domains with the biggest fractions (ties go to the earlier domain).
    The frontend has the same function (src/lib/practiceExam.ts); keep them in step.

    split_by_weight(10, [50, 30, 20]) → [5, 3, 2]
    split_by_weight(30, [13, 23, 25, 11, 28]) → [4, 7, 8, 3, 8]
    """
    weight_sum = sum(weights)
    exact = [total * w / weight_sum for w in weights]
    counts = [int(x) for x in exact]
    leftover = total - sum(counts)
    by_fraction = sorted(range(len(weights)), key=lambda i: (-(exact[i] - counts[i]), i))
    for i in by_fraction[:leftover]:
        counts[i] += 1
    return counts


def practice_exam_id(exam_id: str, length: str) -> str:
    return f"{exam_id}-practice-{length}"  # e.g. "core1-practice-full"


def _practice_exam_specs(
    content_dir: Path, domain_questions: dict[Path, dict[str, Question]]
) -> dict[str, QuizSpec]:
    """One practice exam per exam and length, drawing from every domain by its exam weight."""
    curriculum_file = content_dir / "curriculum.json"
    if not curriculum_file.exists():
        return {}
    curriculum = json.loads(curriculum_file.read_text(encoding="utf-8"))

    specs: dict[str, QuizSpec] = {}
    for exam in curriculum["exams"]:
        domains = exam["domains"]
        for length, size in PRACTICE_EXAM_LENGTHS.items():
            counts = split_by_weight(size, [d["weight"] for d in domains])
            pools = [
                Pool(
                    questions=(
                        qs := domain_questions.get(content_dir / exam["id"] / d["slug"], {})
                    ),
                    pick=min(count, len(qs)),
                )
                for d, count in zip(domains, counts, strict=True)
            ]
            quiz_id = practice_exam_id(exam["id"], length)
            specs[quiz_id] = QuizSpec(quiz_id=quiz_id, required={}, pools=pools)
    return specs


def get_quiz_spec(quiz_id: str) -> QuizSpec | None:
    return load_quiz_specs().get(quiz_id)


def find_question(ref: str) -> Question | None:
    """Look up any question by its reference. None if it has since been removed from content."""
    spec = load_quiz_specs()[MISSED_REVIEW_ID]  # its pool holds every question, by reference
    return spec.pools[0].questions.get(ref)


def select_questions(spec: QuizSpec, question_ids: list[str] | None) -> list[str]:
    """Check the question references the browser says it asked, and return them in order.

    Raises QuestionSetError if they aren't a valid set for this quiz — for example, if a domain
    review is missing one of its own questions, or picked the wrong number of lesson questions.
    """
    if question_ids is None:
        if spec.pools:
            raise QuestionSetError("question_ids is required for this quiz")
        return list(spec.required)  # a lesson quiz: all its questions, in file order

    if len(set(question_ids)) != len(question_ids):
        raise QuestionSetError("A question appears more than once")
    unknown = [ref for ref in question_ids if _lookup(spec, ref) is None]
    if unknown:
        raise QuestionSetError(f"Questions not in this quiz: {unknown}")
    missing = [ref for ref in spec.required if ref not in question_ids]
    if missing:
        raise QuestionSetError(f"Missing questions: {missing}")
    if spec.max_questions:
        if not 1 <= len(question_ids) <= spec.max_questions:
            raise QuestionSetError(f"Ask between 1 and {spec.max_questions} questions")
        return question_ids
    for pool in spec.pools:
        picked = sum(1 for ref in question_ids if ref in pool.questions)
        if picked != pool.pick:
            raise QuestionSetError(f"Expected {pool.pick} questions from a pool, got {picked}")
    return question_ids


def _lookup(spec: QuizSpec, ref: str) -> Question | None:
    if ref in spec.required:
        return spec.required[ref]
    for pool in spec.pools:
        if ref in pool.questions:
            return pool.questions[ref]
    return None


def questions_for(spec: QuizSpec, refs: list[str]) -> list[Question]:
    found = [_lookup(spec, ref) for ref in refs]
    assert all(q is not None for q in found)  # select_questions already checked every ref
    return [q for q in found if q is not None]
