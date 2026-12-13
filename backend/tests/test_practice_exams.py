import uuid

import pytest
from fastapi.testclient import TestClient

from app.services.quizzes import get_quiz_spec, split_by_weight

# Practice exams mix questions from every domain of one exam, sized by each domain's weight.


@pytest.mark.parametrize(
    ("total", "weights", "expected"),
    [
        (10, [50, 30, 20], [5, 3, 2]),
        # Core 1 weights: whole parts 3+6+7+3+8 = 27, so the 3 biggest fractions get one more
        (30, [13, 23, 25, 11, 28], [4, 7, 8, 3, 8]),
        (90, [13, 23, 25, 11, 28], [12, 21, 22, 10, 25]),
        # Core 2 weights: a tie (two .4 fractions) goes to the earlier domain
        (30, [28, 28, 23, 21], [9, 8, 7, 6]),
        (90, [28, 28, 23, 21], [25, 25, 21, 19]),
    ],
)
def test_split_by_weight(total: int, weights: list[int], expected: list[int]) -> None:
    assert split_by_weight(total, weights) == expected
    assert sum(split_by_weight(total, weights)) == total


@pytest.mark.parametrize(
    ("quiz_id", "size"), [("core1-practice-full", 90), ("core2-practice-quick", 30)]
)
def test_practice_exam_has_one_pool_per_domain(quiz_id: str, size: int) -> None:
    spec = get_quiz_spec(quiz_id)
    assert spec is not None
    assert spec.required == {}
    assert sum(pool.pick for pool in spec.pools) == size
    exam = quiz_id.split("-")[0]  # "core1"
    for number, pool in enumerate(spec.pools, start=1):
        # A pool holds only its domain's questions: lessons (core1-2-01), review (core1-2-review)
        assert pool.questions
        assert all(ref.startswith(f"{exam}-{number}-") for ref in pool.questions)


def exam_question_ids(quiz_id: str) -> list[str]:
    """A valid question set: the first `pick` questions from each domain's pool."""
    spec = get_quiz_spec(quiz_id)
    assert spec is not None
    return [ref for pool in spec.pools for ref in list(pool.questions)[: pool.pick]]


def submit(client: TestClient, quiz_id: str, question_ids: list[str], answers: list) -> dict:
    response = client.post(
        f"/learners/{uuid.uuid4()}/attempts",
        json={"lesson_id": quiz_id, "question_ids": question_ids, "answers": answers},
    )
    return {"status": response.status_code, "body": response.json()}


def test_practice_exam_is_graded_by_the_server(client: TestClient) -> None:
    quiz_id = "core1-practice-quick"
    refs = exam_question_ids(quiz_id)
    spec = get_quiz_spec(quiz_id)
    assert spec is not None
    by_ref = {ref: q for pool in spec.pools for ref, q in pool.questions.items()}
    answers = [by_ref[ref].answer for ref in refs]

    result = submit(client, quiz_id, refs, answers)

    assert result["status"] == 201
    assert result["body"]["correct"] == 30
    assert result["body"]["passed"] is True


def test_unanswered_questions_count_as_wrong(client: TestClient) -> None:
    # Time ran out: nothing answered
    quiz_id = "core2-practice-quick"
    refs = exam_question_ids(quiz_id)

    result = submit(client, quiz_id, refs, [None] * len(refs))

    assert result["status"] == 201
    assert result["body"]["correct"] == 0
    assert result["body"]["passed"] is False


def test_practice_exam_rejects_unfair_domain_mix(client: TestClient) -> None:
    # Swap one domain-1 question for an extra domain-2 question: still 30, but the wrong mix
    quiz_id = "core1-practice-quick"
    spec = get_quiz_spec(quiz_id)
    assert spec is not None
    refs = exam_question_ids(quiz_id)
    first_domain = list(spec.pools[0].questions)
    second_domain = list(spec.pools[1].questions)
    refs.remove(first_domain[0])
    refs.append(second_domain[spec.pools[1].pick])

    result = submit(client, quiz_id, refs, [0] * len(refs))

    assert result["status"] == 422
