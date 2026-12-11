"""Tests for passwords and tokens (services/auth.py)."""

from datetime import UTC, datetime, timedelta

import jwt

from app.services.auth import (
    ALGORITHM,
    create_token,
    hash_password,
    password_problem,
    read_token,
    verify_password,
)


def test_short_passwords_are_rejected() -> None:
    assert password_problem("short", "sam@example.com") is not None
    assert password_problem("a" * 11, "sam@example.com") is not None


def test_long_enough_passwords_are_accepted() -> None:
    assert password_problem("a" * 12, "sam@example.com") is None
    assert password_problem("correct horse battery staple", "sam@example.com") is None


def test_huge_passwords_are_rejected() -> None:
    assert password_problem("a" * 129, "sam@example.com") is not None


def test_password_cannot_be_the_email() -> None:
    assert password_problem("Sam.Lee@Example.com", "sam.lee@example.com") is not None


def test_hash_is_not_the_password_and_verifies() -> None:
    hashed = hash_password("correct horse battery staple")
    assert "correct horse" not in hashed
    assert verify_password("correct horse battery staple", hashed)
    assert not verify_password("wrong password!!", hashed)


def test_same_password_hashes_differently_each_time() -> None:
    # Each hash includes a random "salt", so two users with the same password get different hashes
    assert hash_password("same password 123") != hash_password("same password 123")


def test_verify_with_no_user_is_false() -> None:
    assert not verify_password("anything at all", None)


def test_token_round_trip() -> None:
    assert read_token(create_token(42)) == 42


def test_expired_token_is_rejected() -> None:
    eight_days_ago = datetime.now(UTC) - timedelta(days=8)
    assert read_token(create_token(42, now=eight_days_ago)) is None


def test_token_signed_with_another_key_is_rejected() -> None:
    fake = jwt.encode(
        {"sub": "42", "exp": datetime.now(UTC) + timedelta(days=1)}, "x" * 32, algorithm=ALGORITHM
    )
    assert read_token(fake) is None


def test_garbage_token_is_rejected() -> None:
    assert read_token("not-a-token") is None
    assert read_token(create_token(42) + "x") is None
