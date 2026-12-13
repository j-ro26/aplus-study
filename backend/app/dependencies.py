"""Checks that several endpoints share. FastAPI runs them before the endpoint itself.

An endpoint asks for one with `Depends(...)`, e.g. `user: User = Depends(require_user)`.
"""

import uuid

from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlmodel import Session, select

from app.database import get_session
from app.models import User
from app.services.auth import read_token

# Reads the "Authorization: Bearer <token>" header. auto_error=False means a missing header
# isn't an error by itself: guests don't send one.
_bearer = HTTPBearer(auto_error=False)


def optional_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(_bearer),
    session: Session = Depends(get_session),
) -> User | None:
    """The signed-in user, or None for guests. A bad or expired token is an error (401),
    so the browser knows to forget it and sign in again."""
    if credentials is None:
        return None
    user_id = read_token(credentials.credentials)
    user = session.get(User, user_id) if user_id is not None else None
    if user is None:
        raise HTTPException(
            status_code=401,
            detail="Your sign-in has expired. Please log in again.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user


def require_user(user: User | None = Depends(optional_user)) -> User:
    """Like optional_user, but guests get a 401 error."""
    if user is None:
        raise HTTPException(
            status_code=401, detail="Please log in.", headers={"WWW-Authenticate": "Bearer"}
        )
    return user


def check_learner_access(
    learner_id: uuid.UUID,
    user: User | None = Depends(optional_user),
    session: Session = Depends(get_session),
) -> None:
    """Allow access to a learner's progress only if it's a guest's, or it's your own account's.

    Guest ids are random and only known to their own browser, so guests stay open as before.
    An account's progress needs that account's token.
    """
    owner = session.exec(select(User).where(User.learner_id == learner_id)).first()
    if owner is None:
        return  # a guest
    if user is None:
        raise HTTPException(
            status_code=401, detail="Please log in.", headers={"WWW-Authenticate": "Bearer"}
        )
    if user.id != owner.id:
        raise HTTPException(status_code=403, detail="This progress belongs to another account.")
