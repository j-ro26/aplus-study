from collections.abc import Iterator

from alembic import command
from alembic.config import Config
from sqlalchemy import Engine, inspect
from sqlmodel import Session, create_engine

from app.config import BACKEND_DIR, DATABASE_URL, IS_SQLITE

# The engine manages the connection to the database.
# - SQLite needs check_same_thread=False: FastAPI may use the connection from different threads.
# - pool_pre_ping checks a saved connection still works before using it. Online databases (like
#   Neon's free plan) close idle connections, and this quietly reconnects instead of failing.
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if IS_SQLITE else {},
    pool_pre_ping=True,
)


def run_migrations(db: Engine = engine) -> None:
    """Bring the database's tables up to date by running any new Alembic migrations.

    Runs when the server starts (see main.py). Migrations live in backend/migrations/versions/.
    A database made before we used Alembic (by the old create_all) already has the tables of the
    first migration, so it's just marked ("stamped") as up to that point, keeping its data.
    """
    config = Config(str(BACKEND_DIR / "alembic.ini"))
    with db.begin() as connection:
        config.attributes["connection"] = connection  # migrations/env.py uses this connection
        tables = inspect(connection).get_table_names()
        if "quizattempt" in tables and "alembic_version" not in tables:
            command.stamp(config, "0001")
        command.upgrade(config, "head")


def get_session() -> Iterator[Session]:
    """Give each request its own database session, closed automatically afterwards.

    Endpoints ask for one with `session: Session = Depends(get_session)`.
    This is FastAPI's "dependency injection": tests can swap in a different database.
    """
    with Session(engine) as session:
        yield session
