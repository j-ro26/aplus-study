from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session

from app.database import get_session
from app.dependencies import require_user
from app.models import AuthResult, Credentials, User, UserPublic
from app.services.accounts import (
    EmailTakenError,
    authenticate,
    create_user,
    move_guest_progress,
)
from app.services.auth import create_token, password_problem

router = APIRouter(prefix="/auth", tags=["accounts"])


def _signed_in(user: User) -> AuthResult:
    """The response after signing up or logging in: a token plus who you are."""
    assert user.id is not None
    return AuthResult(
        access_token=create_token(user.id),
        user=UserPublic(email=user.email, learner_id=user.learner_id),
    )


@router.post("/signup", status_code=201)
def sign_up(body: Credentials, session: Session = Depends(get_session)) -> AuthResult:
    """Create an account. The browser's guest progress (if any) moves into it."""
    problem = password_problem(body.password, body.email)
    if problem:
        raise HTTPException(status_code=422, detail=problem)
    try:
        user = create_user(session, body.email, body.password)
    except EmailTakenError:
        raise HTTPException(
            status_code=409, detail="An account with this email already exists. Try logging in."
        ) from None
    if body.guest_id:
        move_guest_progress(session, body.guest_id, user)
    return _signed_in(user)


@router.post("/login")
def log_in(body: Credentials, session: Session = Depends(get_session)) -> AuthResult:
    """Sign in. Any progress made as a guest in this browser moves into the account."""
    user = authenticate(session, body.email, body.password)
    if user is None:
        raise HTTPException(
            status_code=401,
            detail="Incorrect email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    if body.guest_id:
        move_guest_progress(session, body.guest_id, user)
    return _signed_in(user)


@router.get("/me")
def who_am_i(user: User = Depends(require_user)) -> UserPublic:
    """The signed-in account. The browser calls this at startup to check its token still works."""
    return UserPublic(email=user.email, learner_id=user.learner_id)
