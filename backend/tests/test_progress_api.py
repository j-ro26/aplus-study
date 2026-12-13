import uuid

from fastapi.testclient import TestClient

from app.services.quizzes import QuizSpec, get_quiz_spec, questions_for

LESSON_ID = "core1-2-01"
REVIEW_ID = "core1-2-review"


def spec(quiz_id: str) -> QuizSpec:
    found = get_quiz_spec(quiz_id)
    assert found is not None
    return found


def correct_answers(lesson_id: str) -> list[int]:
    return [question.answer for question in spec(lesson_id).required.values()]


def wrong_answers(lesson_id: str) -> list[int]:
    # Choice (answer + 1) wrapped around is always a wrong choice
    return [(q.answer + 1) % len(q.choices) for q in spec(lesson_id).required.values()]


def review_question_ids() -> list[str]:
    """A valid set for the domain review: all its own questions + the first N lesson questions."""
    review = spec(REVIEW_ID)
    return list(review.required) + list(review.pools[0].questions)[: review.pools[0].pick]


def attempts_url(learner_id: uuid.UUID) -> str:
    return f"/learners/{learner_id}/attempts"


def progress_url(learner_id: uuid.UUID) -> str:
    return f"/learners/{learner_id}/progress"


def submit_lesson(client: TestClient, learner: uuid.UUID, answers: list[int]) -> dict:
    response = client.post(attempts_url(learner), json={"lesson_id": LESSON_ID, "answers": answers})
    assert response.status_code == 201
    return response.json()


# --- Lesson quizzes -----------------------------------------------------------


def test_new_learner_has_no_progress(client: TestClient) -> None:
    response = client.get(progress_url(uuid.uuid4()))

    assert response.status_code == 200
    assert response.json() == {"lessons": {}}


def test_submitting_correct_answers_passes(client: TestClient) -> None:
    result = submit_lesson(client, uuid.uuid4(), correct_answers(LESSON_ID))

    assert result["percent"] == 100
    assert result["passed"] is True
    assert isinstance(result["attempt_id"], int)


def test_progress_keeps_best_score_and_passed(client: TestClient) -> None:
    learner = uuid.uuid4()
    submit_lesson(client, learner, correct_answers(LESSON_ID))
    submit_lesson(client, learner, wrong_answers(LESSON_ID))

    lesson = client.get(progress_url(learner)).json()["lessons"][LESSON_ID]

    assert lesson["best_percent"] == 100
    assert lesson["passed"] is True
    assert lesson["attempts"] == 2


def test_learners_do_not_see_each_others_progress(client: TestClient) -> None:
    alice, bob = uuid.uuid4(), uuid.uuid4()
    submit_lesson(client, alice, correct_answers(LESSON_ID))

    assert client.get(progress_url(bob)).json() == {"lessons": {}}


def test_unknown_quiz_is_404(client: TestClient) -> None:
    response = client.post(attempts_url(uuid.uuid4()), json={"lesson_id": "nope", "answers": []})

    assert response.status_code == 404


def test_wrong_number_of_answers_is_422(client: TestClient) -> None:
    response = client.post(
        attempts_url(uuid.uuid4()), json={"lesson_id": LESSON_ID, "answers": [0]}
    )

    assert response.status_code == 422


def test_learner_id_must_be_a_uuid(client: TestClient) -> None:
    assert client.get("/learners/not-a-uuid/progress").status_code == 422


# --- Domain reviews -----------------------------------------------------------


def test_domain_review_grades_the_questions_that_were_asked(client: TestClient) -> None:
    ids = review_question_ids()
    answers = [q.answer for q in questions_for(spec(REVIEW_ID), ids)]

    response = client.post(
        attempts_url(uuid.uuid4()),
        json={"lesson_id": REVIEW_ID, "question_ids": ids, "answers": answers},
    )

    assert response.status_code == 201
    assert response.json()["total"] == len(ids)
    assert response.json()["percent"] == 100


def test_domain_review_requires_question_ids(client: TestClient) -> None:
    response = client.post(attempts_url(uuid.uuid4()), json={"lesson_id": REVIEW_ID, "answers": []})

    assert response.status_code == 422


def test_domain_review_rejects_a_hand_picked_question_set(client: TestClient) -> None:
    review = spec(REVIEW_ID)
    cases = {
        "missing a review question": review_question_ids()[1:],
        "too few lesson questions": list(review.required)
        + list(review.pools[0].questions)[: review.pools[0].pick - 1],
        "question from another domain": review_question_ids()[:-1] + ["core1-5-01:q1"],
        "duplicate question": review_question_ids()[:-1] + [review_question_ids()[0]],
    }
    for case, ids in cases.items():
        response = client.post(
            attempts_url(uuid.uuid4()),
            json={"lesson_id": REVIEW_ID, "question_ids": ids, "answers": [0] * len(ids)},
        )
        assert response.status_code == 422, case


# --- Quiz history -------------------------------------------------------------


def test_history_lists_attempts_newest_first(client: TestClient) -> None:
    learner = uuid.uuid4()
    first = submit_lesson(client, learner, wrong_answers(LESSON_ID))
    second = submit_lesson(client, learner, correct_answers(LESSON_ID))

    history = client.get(attempts_url(learner)).json()

    assert [a["id"] for a in history] == [second["attempt_id"], first["attempt_id"]]
    assert history[0]["lesson_id"] == LESSON_ID
    assert history[0]["percent"] == 100


def test_saved_attempt_shows_each_question_and_answer(client: TestClient) -> None:
    learner = uuid.uuid4()
    answers = wrong_answers(LESSON_ID)
    attempt_id = submit_lesson(client, learner, answers)["attempt_id"]

    detail = client.get(f"{attempts_url(learner)}/{attempt_id}").json()

    assert detail["details_saved"] is True
    assert [q["chosen"] for q in detail["questions"]] == answers
    first = detail["questions"][0]
    assert first["question_id"] == f"{LESSON_ID}:q1"
    assert first["question"]["prompt"]
    assert first["question"]["explanation"]


def test_history_times_say_they_are_utc(client: TestClient) -> None:
    learner = uuid.uuid4()
    submit_lesson(client, learner, correct_answers(LESSON_ID))

    created_at = client.get(attempts_url(learner)).json()[0]["created_at"]

    # Without a time zone, browsers would treat the time as local and show it hours off
    assert created_at.endswith("Z") or created_at.endswith("+00:00")


def test_cannot_open_another_learners_attempt(client: TestClient) -> None:
    alice, bob = uuid.uuid4(), uuid.uuid4()
    attempt_id = submit_lesson(client, alice, correct_answers(LESSON_ID))["attempt_id"]

    assert client.get(f"{attempts_url(bob)}/{attempt_id}").status_code == 404
    assert client.get(attempts_url(bob)).json() == []


def test_saved_domain_review_keeps_each_questions_lesson(client: TestClient) -> None:
    learner = uuid.uuid4()
    ids = review_question_ids()
    attempt_id = client.post(
        attempts_url(learner),
        json={"lesson_id": REVIEW_ID, "question_ids": ids, "answers": [0] * len(ids)},
    ).json()["attempt_id"]

    detail = client.get(f"{attempts_url(learner)}/{attempt_id}").json()

    # The history page uses lessonId to show the per-lesson breakdown
    first_review_question = detail["questions"][0]["question"]
    assert first_review_question["lessonId"] == "core1-2-01"
