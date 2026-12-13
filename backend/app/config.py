import os
import secrets
from pathlib import Path

# Settings in one place. Each can be overridden with an environment variable when deploying.

BACKEND_DIR = Path(__file__).resolve().parent.parent  # .../aplus-study/backend

# Where the lesson and quiz files live (shared with the frontend)
CONTENT_DIR = Path(os.environ.get("CONTENT_DIR", BACKEND_DIR.parent / "content"))


def _database_url() -> str:
    """Where the database is. Development: an SQLite file (backend/aplus.db).
    Online: set DATABASE_URL to the PostgreSQL address the database host gives you (e.g. Neon)."""
    # Pasted values sometimes keep the quotes or spaces around them (e.g. copied from a .env file)
    url = os.environ.get("DATABASE_URL", "").strip().strip("\"'").strip()
    if not url:
        if os.environ.get("RENDER"):  # Render sets RENDER=true on its servers
            # Without this, the server would quietly use an SQLite file, which Render's free plan
            # wipes on every restart — losing everyone's progress. Better to fail loudly.
            raise RuntimeError(
                "Set the DATABASE_URL environment variable on Render (see CLAUDE.md)"
            )
        url = f"sqlite:///{BACKEND_DIR / 'aplus.db'}"
    # Hosts give addresses like "postgresql://user:pass@host/db". The part before "://" tells
    # SQLAlchemy which driver to use; we use psycopg (version 3), so make that explicit.
    for prefix in ("postgres://", "postgresql://"):
        if url.startswith(prefix):
            return "postgresql+psycopg://" + url.removeprefix(prefix)
    return url


DATABASE_URL = _database_url()
IS_SQLITE = DATABASE_URL.startswith("sqlite")

# Websites allowed to call this API from a browser (see CORS in main.py)
# (Separate several with commas. Spaces and a trailing "/" are removed, because the browser sends
# the address without them and CORS needs an exact match.)
ALLOWED_ORIGINS = [
    origin.strip().rstrip("/")
    for origin in os.environ.get("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
    if origin.strip()
]

# Share of answers needed to pass a lesson's quiz
PASS_MARK = 0.8

# Practice exams: length name → number of questions (one minute per question).
# The real A+ exams have up to 90 questions in 90 minutes.
PRACTICE_EXAM_LENGTHS = {"quick": 30, "full": 90}

# "Missed questions" practice: the quiz id, and the most questions one round may ask
MISSED_REVIEW_ID = "missed-review"
MISSED_REVIEW_SIZE = 20


# --- Accounts -----------------------------------------------------------------------------


def _load_secret_key() -> str:
    """The secret used to sign sign-in tokens. Anyone who knows it could fake a token.

    When deployed, set the JWT_SECRET environment variable. During development we create a
    random secret once and keep it in backend/.secret_key (ignored by git), so tokens keep
    working when the server restarts.
    """
    from_env = os.environ.get("JWT_SECRET")
    if from_env:
        return from_env
    if not IS_SQLITE:
        # Online (a real database) the server's files are wiped on every restart, so a secret saved
        # in a file would change each time and sign everyone out. Refuse to start instead.
        raise RuntimeError(
            "Set the JWT_SECRET environment variable when using a PostgreSQL database"
        )
    key_file = BACKEND_DIR / ".secret_key"
    if not key_file.exists():
        key_file.write_text(secrets.token_urlsafe(48), encoding="utf-8")
    return key_file.read_text(encoding="utf-8").strip()


SECRET_KEY = _load_secret_key()

# How long a sign-in lasts before the user must log in again
TOKEN_LIFETIME_DAYS = 7

# Password rules (checked in services/auth.py). The upper limit stops someone sending a
# huge "password" that would take the server a long time to hash.
MIN_PASSWORD_LENGTH = 12
MAX_PASSWORD_LENGTH = 128
