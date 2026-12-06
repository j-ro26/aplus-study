import uuid

from fastapi.testclient import TestClient

from app.services.quizzes import get_quiz

LESSON_ID = "core1-2-01"


def correct_answers(lesson_id: str) -> list[int]:
    quiz = get_quiz(lesson_id)
    assert quiz is not None
    return [question.answer for question in quiz.questions]


def wrong_answers(lesson_id: str) -> list[int]:
    # Choice (answer + 1) wrapped around is always a wrong choice
    quiz = get_quiz(lesson_id)
    assert quiz is not None
    return [(q.answer + 1) % len(q.choices) for q in quiz.questions]


def attempts_url(learner_id: uuid.UUID) -> str:
    return f"/learners/{learner_id}/attempts"


def progress_url(learner_id: uuid.UUID) -> str:
    return f"/learners/{learner_id}/progress"


def test_new_learner_has_no_progress(client: TestClient) -> None:
    response = client.get(progress_url(uuid.uuid4()))

    assert response.status_code == 200
    assert response.json() == {"lessons": {}}


def test_submitting_correct_answers_passes(client: TestClient) -> None:
    learner = uuid.uuid4()

    response = client.post(
        attempts_url(learner), json={"lesson_id": LESSON_ID, "answers": correct_answers(LESSON_ID)}
    )

    assert response.status_code == 201
    assert response.json()["percent"] == 100
    assert response.json()["passed"] is True


def test_progress_keeps_best_score_and_passed(client: TestClient) -> None:
    learner = uuid.uuid4()
    client.post(
        attempts_url(learner), json={"lesson_id": LESSON_ID, "answers": correct_answers(LESSON_ID)}
    )
    client.post(
        attempts_url(learner), json={"lesson_id": LESSON_ID, "answers": wrong_answers(LESSON_ID)}
    )

    lesson = client.get(progress_url(learner)).json()["lessons"][LESSON_ID]

    assert lesson["best_percent"] == 100
    assert lesson["passed"] is True
    assert lesson["attempts"] == 2


def test_learners_do_not_see_each_others_progress(client: TestClient) -> None:
    alice, bob = uuid.uuid4(), uuid.uuid4()
    client.post(
        attempts_url(alice), json={"lesson_id": LESSON_ID, "answers": correct_answers(LESSON_ID)}
    )

    assert client.get(progress_url(bob)).json() == {"lessons": {}}


def test_unknown_lesson_is_404(client: TestClient) -> None:
    response = client.post(attempts_url(uuid.uuid4()), json={"lesson_id": "nope", "answers": []})

    assert response.status_code == 404


def test_wrong_number_of_answers_is_422(client: TestClient) -> None:
    response = client.post(
        attempts_url(uuid.uuid4()), json={"lesson_id": LESSON_ID, "answers": [0]}
    )

    assert response.status_code == 422


def test_learner_id_must_be_a_uuid(client: TestClient) -> None:
    assert client.get("/learners/not-a-uuid/progress").status_code == 422
