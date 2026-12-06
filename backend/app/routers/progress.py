import uuid

from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from app.database import get_session
from app.models import AttemptCreate, AttemptResult, Progress, QuizAttempt
from app.services.grading import grade
from app.services.progress import summarize
from app.services.quizzes import get_quiz

# All routes here start with /learners/{learner_id}. learner_id must be a UUID —
# FastAPI rejects anything else with a 422 error before our code runs.
router = APIRouter(prefix="/learners/{learner_id}", tags=["progress"])


@router.post("/attempts", status_code=201)
def submit_attempt(
    learner_id: uuid.UUID,
    attempt: AttemptCreate,
    session: Session = Depends(get_session),
) -> AttemptResult:
    """Grade a finished quiz, save the attempt, and return the score."""
    quiz = get_quiz(attempt.lesson_id)
    if quiz is None:
        raise HTTPException(status_code=404, detail=f"No quiz for lesson {attempt.lesson_id!r}")
    if len(attempt.answers) != len(quiz.questions):
        raise HTTPException(
            status_code=422,
            detail=f"Expected {len(quiz.questions)} answers, got {len(attempt.answers)}",
        )

    result = grade(quiz, attempt.answers)
    session.add(QuizAttempt(learner_id=learner_id, **result.model_dump()))
    session.commit()
    return result


@router.get("/progress")
def get_progress(learner_id: uuid.UUID, session: Session = Depends(get_session)) -> Progress:
    """Return the learner's progress for every lesson they've attempted."""
    attempts = session.exec(select(QuizAttempt).where(QuizAttempt.learner_id == learner_id))
    return summarize(attempts)
