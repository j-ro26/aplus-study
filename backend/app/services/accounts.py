"""Creating accounts, checking sign-ins, and moving guest progress into an account."""

import uuid

from sqlmodel import Session, col, select, update

from app.models import QuizAttempt, User
from app.services.auth import hash_password, verify_password


class EmailTakenError(Exception):
    """Someone already signed up with this email."""


def normalize_email(email: str) -> str:
    """Emails are compared in lowercase, so "Sam@Example.com" and "sam@example.com" match."""
    return email.strip().lower()


def find_user_by_email(session: Session, email: str) -> User | None:
    return session.exec(select(User).where(User.email == normalize_email(email))).first()


def create_user(session: Session, email: str, password: str) -> User:
    """Save a new account with a hashed password. Raises EmailTakenError if the email is used."""
    if find_user_by_email(session, email) is not None:
        raise EmailTakenError
    user = User(email=normalize_email(email), password_hash=hash_password(password))
    session.add(user)
    session.commit()
    session.refresh(user)
    return user


def authenticate(session: Session, email: str, password: str) -> User | None:
    """The user if the email and password match, otherwise None.

    It doesn't say *which* was wrong, so attackers can't use it to find out who has an account.
    """
    user = find_user_by_email(session, email)
    if not verify_password(password, user.password_hash if user else None):
        return None
    return user


def move_guest_progress(session: Session, guest_id: uuid.UUID, user: User) -> int:
    """Move a guest's quiz attempts into the user's account. Returns how many moved.

    Only real guest ids are moved: if the id belongs to an account, nothing happens.
    Otherwise someone could "sign in" with another person's learner id and take their progress.
    """
    if guest_id == user.learner_id:
        return 0
    owner = session.exec(select(User).where(User.learner_id == guest_id)).first()
    if owner is not None:
        return 0
    result = session.exec(
        update(QuizAttempt)
        .where(col(QuizAttempt.learner_id) == guest_id)
        .values(learner_id=user.learner_id)
    )
    session.commit()
    return result.rowcount
