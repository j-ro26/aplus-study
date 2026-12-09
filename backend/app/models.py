import uuid
from datetime import UTC, datetime

from sqlmodel import Field, SQLModel

# ---------------------------------------------------------------------------
# Database tables (table=True means SQLModel creates a real table for the class)
# ---------------------------------------------------------------------------


class QuizAttempt(SQLModel, table=True):
    """One finished quiz. Progress (best score, passed) is calculated from these rows."""

    id: int | None = Field(default=None, primary_key=True)  # filled in by the database
    learner_id: uuid.UUID = Field(index=True)  # who took it (an anonymous id until Phase 4)
    lesson_id: str = Field(index=True)  # e.g. "core1-2-01"
    correct: int
    total: int
    percent: int  # 0-100, rounded
    passed: bool
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


# ---------------------------------------------------------------------------
# Request and response shapes (not tables): FastAPI checks incoming JSON against
# these and uses them to build the API docs at /docs.
# ---------------------------------------------------------------------------


class AttemptCreate(SQLModel):
    """What the frontend sends when a quiz is finished."""

    lesson_id: str
    answers: list[int | None]  # chosen choice index for each question, in order; null = skipped


class AttemptResult(SQLModel):
    """What the API sends back after grading."""

    lesson_id: str
    correct: int
    total: int
    percent: int
    passed: bool


class LessonProgress(SQLModel):
    best_percent: int
    passed: bool
    attempts: int
    last_attempt_at: datetime


class Progress(SQLModel):
    """All of one learner's progress, keyed by lesson id."""

    lessons: dict[str, LessonProgress]
