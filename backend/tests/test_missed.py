import uuid

from fastapi.testclient import TestClient

from app.services.quizzes import get_quiz_spec

# "Missed questions": the questions whose latest answer was wrong, and a quiz to practice them.

LESSON_ID = "core1-2-01"


def lesson_questions() -> dict:
    spec = get_quiz_spec(LESSON_ID)
    assert spec is not None
    return spec.required  # reference → question


def submit(
    client: TestClient, learner: uuid.UUID, quiz_id: str, refs: list[str] | None, answers: list
):
    return client.post(
        f"/learners/{learner}/attempts",
        json={"lesson_id": quiz_id, "question_ids": refs, "answers": answers},
    )


def missed(client: TestClient, learner: uuid.UUID) -> list[str]:
    response = client.get(f"/learners/{learner}/missed")
    assert response.status_code == 200
    return response.json()["question_ids"]


def test_new_learner_has_nothing_missed(client: TestClient) -> None:
    assert missed(client, uuid.uuid4()) == []


def test_wrong_and_skipped_answers_are_missed(client: TestClient) -> None:
    learner = uuid.uuid4()
    questions = list(lesson_questions().items())
    # Right on every question except: the first is wrong, the second is skipped
    answers: list[int | None] = [q.answer for _, q in questions]
    answers[0] = (questions[0][1].answer + 1) % len(questions[0][1].choices)
    answers[1] = None

    submit(client, learner, LESSON_ID, None, answers)

    assert missed(client, learner) == [questions[0][0], questions[1][0]]


def test_answering_right_later_removes_a_question(client: TestClient) -> None:
    learner = uuid.uuid4()
    questions = list(lesson_questions().items())
    submit(client, learner, LESSON_ID, None, [None] * len(questions))  # everything missed
    first_ref, first = questions[0]

    response = submit(client, learner, "missed-review", [first_ref], [first.answer])

    assert response.status_code == 201
    assert response.json()["correct"] == 1
    remaining = missed(client, learner)
    assert first_ref not in remaining
    assert len(remaining) == len(questions) - 1


def test_missed_review_can_mix_questions_from_any_quiz(client: TestClient) -> None:
    refs = ["core1-2-01:q1", "core2-4-10:q1", "core1-2-review:q1"]
    response = submit(client, uuid.uuid4(), "missed-review", refs, [0, 0, 0])
    assert response.status_code == 201
    assert response.json()["total"] == 3


def test_missed_review_limits(client: TestClient) -> None:
    learner = uuid.uuid4()
    all_refs = list(lesson_questions()) + list(get_quiz_spec("core1-2-02").required)  # type: ignore[union-attr]
    too_many = all_refs[:21]

    assert submit(client, learner, "missed-review", [], []).status_code == 422
    assert submit(client, learner, "missed-review", too_many, [0] * 21).status_code == 422
    assert submit(client, learner, "missed-review", ["core1-2-01:q999"], [0]).status_code == 422
    assert submit(client, learner, "missed-review", None, [0]).status_code == 422
