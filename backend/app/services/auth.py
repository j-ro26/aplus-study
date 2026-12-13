"""Passwords and sign-in tokens. No HTTP details here, so it's easy to test.

Two ideas to know:
- **Hashing:** we never store passwords. We store a *hash*: a scrambled value made from the
  password that can't be turned back into it. To check a sign-in, we hash what was typed and
  compare. Argon2 is deliberately slow, which makes guessing millions of passwords impractical.
- **Tokens (JWT):** after signing in, the browser gets a token, a small piece of text the
  server has signed with its secret key. The browser sends it with each request to prove who
  it is. Nobody can change or fake a token without the secret key.
"""

from datetime import UTC, datetime, timedelta

import jwt
from pwdlib import PasswordHash

from app.config import MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH, SECRET_KEY, TOKEN_LIFETIME_DAYS

ALGORITHM = "HS256"  # how tokens are signed (the same one FastAPI's tutorial uses)

_hasher = PasswordHash.recommended()  # Argon2 with recommended settings

# Checked when an email isn't found, so "no such user" takes as long as "wrong password".
# Otherwise an attacker could time the answers to learn which emails have accounts.
_DUMMY_HASH = _hasher.hash("not a real password")


def password_problem(password: str, email: str) -> str | None:
    """Return why a new password isn't allowed, or None if it's fine."""
    if len(password) < MIN_PASSWORD_LENGTH:
        return f"Password must be at least {MIN_PASSWORD_LENGTH} characters."
    if len(password) > MAX_PASSWORD_LENGTH:
        return f"Password must be at most {MAX_PASSWORD_LENGTH} characters."
    if password.strip().lower() == email.strip().lower():
        return "Password can't be the same as your email."
    return None


def hash_password(password: str) -> str:
    return _hasher.hash(password)


def verify_password(password: str, password_hash: str | None) -> bool:
    """True if the password matches. Pass None when there's no such user (see _DUMMY_HASH)."""
    if password_hash is None:
        _hasher.verify(password, _DUMMY_HASH)  # same amount of work, result ignored
        return False
    return _hasher.verify(password, password_hash)


def create_token(user_id: int, now: datetime | None = None) -> str:
    """A signed token saying "this is user <user_id>", valid for TOKEN_LIFETIME_DAYS."""
    now = now or datetime.now(UTC)
    payload = {
        "sub": str(user_id),  # "subject": who the token is about
        "iat": now,  # issued at
        "exp": now + timedelta(days=TOKEN_LIFETIME_DAYS),  # expires
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def read_token(token: str) -> int | None:
    """The user id inside a valid token, or None if it's expired, changed, or fake."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return int(payload["sub"])
    except (jwt.InvalidTokenError, KeyError, ValueError):
        return None
