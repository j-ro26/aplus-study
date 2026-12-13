import uuid
from datetime import UTC, datetime

from pydantic import EmailStr, field_validator
from sqlalchemy import JSON, Column
from sqlmodel import Field, SQLModel

from app.services.quizzes import Question

# ---------------------------------------------------------------------------
# Database tables (table=True means SQLModel creates a real table for the class)
# ---------------------------------------------------------------------------


class QuizAttempt(SQLModel, table=True):
    """One finished quiz. Progress (best score, passed) is calculated from these rows."""

    id: int | None = Field(default=None, primary_key=True)  # filled in by the database
    learner_id: uuid.UUID = Field(index=True)  # who took it: a guest id or a User's learner_id
    # Which quiz: a lesson id ("core1-2-01") or a domain review id ("core1-2-review")
    lesson_id: str = Field(index=True)
    correct: int
    total: int
    percent: int  # 0-100, rounded
    passed: bool
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    # Saved so the quiz can be reviewed later. JSON columns store a whole list in one cell.
    # None for attempts made before quiz history existed.
    question_ids: list[str] | None = Field(default=None, sa_column=Column(JSON))
    answers: list[int | None] | None = Field(default=None, sa_column=Column(JSON))


class User(SQLModel, table=True):
    """An account. Its quiz attempts are the QuizAttempt rows with its learner_id."""

    id: int | None = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)  # stored in lowercase
    password_hash: str  # never the password itself (see services/auth.py)
    # Every account has its own learner id, so quiz attempts work the same for guests and users
    learner_id: uuid.UUID = Field(default_factory=uuid.uuid4, unique=True, index=True)
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


# ---------------------------------------------------------------------------
# Request and response shapes (not tables): FastAPI checks incoming JSON against
# these and uses them to build the API docs at /docs.
# ---------------------------------------------------------------------------


class AttemptCreate(SQLModel):
    """What the frontend sends when a quiz is finished."""

    lesson_id: str  # the quiz id (lesson id or domain review id)
    answers: list[int | None]  # chosen choice index for each question, in order; null = skipped
    # Which questions were asked, in order, as "<quiz id>:<question id>" references.
    # Required for domain reviews (their questions are picked at random); optional for lessons.
    question_ids: list[str] | None = None


class Score(SQLModel):
    correct: int
    total: int
    percent: int
    passed: bool


class AttemptResult(Score):
    """What the API sends back after grading."""

    lesson_id: str
    attempt_id: int  # use it to open this attempt again from the quiz history


class AttemptSummary(Score):
    """One row in the quiz history list."""

    id: int
    lesson_id: str
    created_at: datetime

    @field_validator("created_at")
    @classmethod
    def mark_as_utc(cls, value: datetime) -> datetime:
        # SQLite forgets time zones, so times come back without one. They were saved in UTC;
        # saying so lets the browser convert them to the learner's local time correctly.
        return value if value.tzinfo else value.replace(tzinfo=UTC)


class ReviewedQuestion(SQLModel):
    question_id: str  # the "<quiz id>:<question id>" reference
    chosen: int | None  # the learner's answer
    question: Question | None  # None if the question has since been removed from the content


class AttemptDetail(AttemptSummary):
    """A saved quiz with every question and the learner's answers."""

    details_saved: bool  # False for attempts made before quiz history existed
    questions: list[ReviewedQuestion]


class MissedQuestions(SQLModel):
    """Questions the learner should practice: their latest answer to each was wrong."""

    question_ids: list[str]  # references like "core1-2-03:q4"


class LessonProgress(SQLModel):
    best_percent: int
    passed: bool
    attempts: int
    last_attempt_at: datetime


class Progress(SQLModel):
    """All of one learner's progress, keyed by quiz id (lessons and domain reviews)."""

    lessons: dict[str, LessonProgress]


class Credentials(SQLModel):
    """What the sign-up and log-in forms send."""

    email: EmailStr  # FastAPI rejects anything that isn't a valid email address
    password: str
    # The browser's guest id, if it has one: its quiz attempts move into the account
    guest_id: uuid.UUID | None = None


class UserPublic(SQLModel):
    """What the API shows about an account (never the password hash)."""

    email: str
    learner_id: uuid.UUID


class AuthResult(SQLModel):
    """Sent back after signing up or logging in."""

    access_token: str  # the browser sends this back as "Authorization: Bearer <token>"
    token_type: str = "bearer"
    user: UserPublic
