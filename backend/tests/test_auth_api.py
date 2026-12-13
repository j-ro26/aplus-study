"""Tests for the account endpoints and for protecting account progress."""

import uuid

from fastapi.testclient import TestClient

from tests.test_progress_api import (
    LESSON_ID,
    attempts_url,
    correct_answers,
    progress_url,
    submit_lesson,
)

PASSWORD = "correct horse battery staple"


def sign_up(
    client: TestClient, email: str = "sam@example.com", guest_id: uuid.UUID | None = None
) -> dict:
    body = {"email": email, "password": PASSWORD}
    if guest_id:
        body["guest_id"] = str(guest_id)
    response = client.post("/auth/signup", json=body)
    assert response.status_code == 201, response.text
    return response.json()


def auth(result: dict) -> dict[str, str]:
    """The header that proves who you are."""
    return {"Authorization": f"Bearer {result['access_token']}"}


def learner_of(result: dict) -> uuid.UUID:
    return uuid.UUID(result["user"]["learner_id"])


# --- Signing up ---------------------------------------------------------------------------


def test_sign_up_returns_a_token_and_the_user(client: TestClient) -> None:
    result = sign_up(client, email="Sam@Example.com")

    assert result["token_type"] == "bearer"
    assert result["access_token"]
    assert result["user"]["email"] == "sam@example.com"  # stored in lowercase
    assert "password_hash" not in result["user"]


def test_email_can_only_be_used_once(client: TestClient) -> None:
    sign_up(client, email="sam@example.com")
    response = client.post("/auth/signup", json={"email": "SAM@example.com", "password": PASSWORD})
    assert response.status_code == 409


def test_sign_up_rejects_short_passwords(client: TestClient) -> None:
    response = client.post("/auth/signup", json={"email": "sam@example.com", "password": "short"})
    assert response.status_code == 422


def test_sign_up_rejects_invalid_emails(client: TestClient) -> None:
    response = client.post("/auth/signup", json={"email": "not-an-email", "password": PASSWORD})
    assert response.status_code == 422


# --- Logging in ---------------------------------------------------------------------------


def test_log_in_with_the_right_password(client: TestClient) -> None:
    signed_up = sign_up(client)
    response = client.post("/auth/login", json={"email": "SAM@example.com", "password": PASSWORD})

    assert response.status_code == 200
    assert response.json()["user"]["learner_id"] == signed_up["user"]["learner_id"]


def test_wrong_password_and_unknown_email_get_the_same_answer(client: TestClient) -> None:
    sign_up(client)
    wrong_password = client.post(
        "/auth/login", json={"email": "sam@example.com", "password": "wrong password!!"}
    )
    unknown_email = client.post(
        "/auth/login", json={"email": "nobody@example.com", "password": PASSWORD}
    )

    assert wrong_password.status_code == unknown_email.status_code == 401
    assert wrong_password.json() == unknown_email.json()  # doesn't reveal who has an account


def test_me_needs_a_valid_token(client: TestClient) -> None:
    result = sign_up(client)

    assert client.get("/auth/me", headers=auth(result)).json()["email"] == "sam@example.com"
    assert client.get("/auth/me").status_code == 401
    assert client.get("/auth/me", headers={"Authorization": "Bearer nonsense"}).status_code == 401


# --- Guest progress moves into the account ------------------------------------------------


def test_sign_up_moves_guest_progress_into_the_account(client: TestClient) -> None:
    guest = uuid.uuid4()
    submit_lesson(client, guest, correct_answers(LESSON_ID))

    result = sign_up(client, guest_id=guest)

    account_progress = client.get(progress_url(learner_of(result)), headers=auth(result)).json()
    assert account_progress["lessons"][LESSON_ID]["passed"] is True
    assert client.get(progress_url(guest)).json() == {"lessons": {}}  # nothing left behind


def test_log_in_moves_guest_progress_into_the_account(client: TestClient) -> None:
    sign_up(client)
    guest = uuid.uuid4()
    submit_lesson(client, guest, correct_answers(LESSON_ID))

    result = client.post(
        "/auth/login",
        json={"email": "sam@example.com", "password": PASSWORD, "guest_id": str(guest)},
    ).json()

    history = client.get(attempts_url(learner_of(result)), headers=auth(result)).json()
    assert len(history) == 1


def test_cannot_take_another_accounts_progress(client: TestClient) -> None:
    victim = sign_up(client, email="victim@example.com")
    client.post(
        attempts_url(learner_of(victim)),
        json={"lesson_id": LESSON_ID, "answers": correct_answers(LESSON_ID)},
        headers=auth(victim),
    )

    # The attacker pretends the victim's learner id is their own guest id
    attacker = sign_up(client, email="attacker@example.com", guest_id=learner_of(victim))

    attacker_history = client.get(attempts_url(learner_of(attacker)), headers=auth(attacker))
    victim_history = client.get(attempts_url(learner_of(victim)), headers=auth(victim))
    assert attacker_history.json() == []
    assert len(victim_history.json()) == 1


# --- Account progress is private ----------------------------------------------------------


def test_account_progress_needs_its_token(client: TestClient) -> None:
    sam = sign_up(client, email="sam@example.com")
    alex = sign_up(client, email="alex@example.com")
    url = progress_url(learner_of(sam))

    assert client.get(url).status_code == 401  # not logged in
    assert client.get(url, headers=auth(alex)).status_code == 403  # someone else
    assert client.get(url, headers=auth(sam)).status_code == 200  # the owner


def test_cannot_submit_quizzes_to_someone_elses_account(client: TestClient) -> None:
    sam = sign_up(client)
    response = client.post(
        attempts_url(learner_of(sam)),
        json={"lesson_id": LESSON_ID, "answers": correct_answers(LESSON_ID)},
    )
    assert response.status_code == 401


def test_guests_still_work_without_logging_in(client: TestClient) -> None:
    guest = uuid.uuid4()
    submit_lesson(client, guest, correct_answers(LESSON_ID))
    assert client.get(progress_url(guest)).status_code == 200
