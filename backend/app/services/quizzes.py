import json
from dataclasses import dataclass, field
from functools import cache
from pathlib import Path

from pydantic import BaseModel

from app.config import CONTENT_DIR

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
class QuizSpec:
    """Which questions one quiz may ask.

    Every `required` question is always asked, plus exactly `pick` questions from `pool`.
    A lesson quiz has only required questions; a domain review also draws from its lessons.
    """

    quiz_id: str
    required: dict[str, Question]  # reference → question
    pool: dict[str, Question] = field(default_factory=dict)
    pick: int = 0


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

    for path in content_dir.rglob("domain-review.json"):
        review = DomainReview.model_validate(json.loads(path.read_text(encoding="utf-8")))
        pool = lesson_pools.get(path.parent, {})
        specs[review.id] = QuizSpec(
            quiz_id=review.id,
            required=_refs(review.id, review.questions),
            pool=pool,
            pick=min(review.fromLessons, len(pool)),
        )
    return specs


def get_quiz_spec(quiz_id: str) -> QuizSpec | None:
    return load_quiz_specs().get(quiz_id)


def find_question(ref: str) -> Question | None:
    """Look up any question by its reference. None if it has since been removed from content."""
    for spec in load_quiz_specs().values():
        if ref in spec.required:
            return spec.required[ref]
    return None


def select_questions(spec: QuizSpec, question_ids: list[str] | None) -> list[str]:
    """Check the question references the browser says it asked, and return them in order.

    Raises QuestionSetError if they aren't a valid set for this quiz — for example, if a domain
    review is missing one of its own questions, or picked the wrong number of lesson questions.
    """
    if question_ids is None:
        if spec.pick:
            raise QuestionSetError("question_ids is required for this quiz")
        return list(spec.required)  # a lesson quiz: all its questions, in file order

    if len(set(question_ids)) != len(question_ids):
        raise QuestionSetError("A question appears more than once")
    unknown = [ref for ref in question_ids if ref not in spec.required and ref not in spec.pool]
    if unknown:
        raise QuestionSetError(f"Questions not in this quiz: {unknown}")
    missing = [ref for ref in spec.required if ref not in question_ids]
    if missing:
        raise QuestionSetError(f"Missing questions: {missing}")
    picked = sum(1 for ref in question_ids if ref in spec.pool)
    if picked != spec.pick:
        raise QuestionSetError(f"Expected {spec.pick} questions from the lessons, got {picked}")
    return question_ids


def questions_for(spec: QuizSpec, refs: list[str]) -> list[Question]:
    return [spec.required.get(ref) or spec.pool[ref] for ref in refs]
