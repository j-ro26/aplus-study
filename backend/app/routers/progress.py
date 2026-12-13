import uuid

from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, col, select

from app.database import get_session
from app.dependencies import check_learner_access
from app.models import (
    AttemptCreate,
    AttemptDetail,
    AttemptResult,
    AttemptSummary,
    MissedQuestions,
    Progress,
    QuizAttempt,
)
from app.services.grading import grade
from app.services.history import review_attempt
from app.services.missed import missed_questions
from app.services.progress import summarize
from app.services.quizzes import QuestionSetError, get_quiz_spec, questions_for, select_questions

# All routes here start with /learners/{learner_id}. learner_id must be a UUID —
# FastAPI rejects anything else with a 422 error before our code runs.
# check_learner_access runs before every route: an account's progress needs that account's
# sign-in token; guest progress stays open (see app/dependencies.py).
router = APIRouter(
    prefix="/learners/{learner_id}",
    tags=["progress"],
    dependencies=[Depends(check_learner_access)],
)


@router.post("/attempts", status_code=201)
def submit_attempt(
    learner_id: uuid.UUID,
    attempt: AttemptCreate,
    session: Session = Depends(get_session),
) -> AttemptResult:
    """Grade a finished quiz, save the attempt, and return the score."""
    spec = get_quiz_spec(attempt.lesson_id)
    if spec is None:
        raise HTTPException(status_code=404, detail=f"No quiz with id {attempt.lesson_id!r}")
    try:
        refs = select_questions(spec, attempt.question_ids)
    except QuestionSetError as err:
        raise HTTPException(status_code=422, detail=str(err)) from err
    if len(attempt.answers) != len(refs):
        raise HTTPException(
            status_code=422, detail=f"Expected {len(refs)} answers, got {len(attempt.answers)}"
        )

    score = grade(questions_for(spec, refs), attempt.answers)
    row = QuizAttempt(
        learner_id=learner_id,
        lesson_id=spec.quiz_id,
        question_ids=refs,
        answers=attempt.answers,
        **score.model_dump(),
    )
    session.add(row)
    session.commit()
    session.refresh(row)  # reload the row to get the id the database gave it
    assert row.id is not None
    return AttemptResult(lesson_id=spec.quiz_id, attempt_id=row.id, **score.model_dump())


@router.get("/progress")
def get_progress(learner_id: uuid.UUID, session: Session = Depends(get_session)) -> Progress:
    """Return the learner's progress for every quiz they've attempted."""
    attempts = session.exec(select(QuizAttempt).where(QuizAttempt.learner_id == learner_id))
    return summarize(attempts)


@router.get("/missed")
def get_missed(learner_id: uuid.UUID, session: Session = Depends(get_session)) -> MissedQuestions:
    """Questions whose latest answer was wrong, for the "Missed questions" practice."""
    attempts = session.exec(select(QuizAttempt).where(QuizAttempt.learner_id == learner_id))
    return MissedQuestions(question_ids=missed_questions(attempts))


@router.get("/attempts")
def list_attempts(
    learner_id: uuid.UUID, session: Session = Depends(get_session)
) -> list[AttemptSummary]:
    """The learner's quiz history, newest first."""
    attempts = session.exec(
        select(QuizAttempt)
        .where(QuizAttempt.learner_id == learner_id)
        .order_by(col(QuizAttempt.created_at).desc(), col(QuizAttempt.id).desc())
    )
    return [AttemptSummary.model_validate(a, from_attributes=True) for a in attempts]


@router.get("/attempts/{attempt_id}")
def get_attempt(
    learner_id: uuid.UUID, attempt_id: int, session: Session = Depends(get_session)
) -> AttemptDetail:
    """One saved quiz with every question, the learner's answers, and the explanations."""
    attempt = session.get(QuizAttempt, attempt_id)
    # Also 404 for someone else's attempt, so learners can't read each other's quizzes
    if attempt is None or attempt.learner_id != learner_id:
        raise HTTPException(status_code=404, detail="Attempt not found")
    return review_attempt(attempt)
