from collections.abc import Iterator

from sqlmodel import Session, SQLModel, create_engine

from app.config import DATABASE_URL

# The engine manages the connection to the database.
# check_same_thread=False is needed for SQLite because FastAPI may use the
# connection from different threads.
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})


def create_db_and_tables() -> None:
    """Create any tables defined in models.py that don't exist yet."""
    SQLModel.metadata.create_all(engine)


def get_session() -> Iterator[Session]:
    """Give each request its own database session, closed automatically afterwards.

    Endpoints ask for one with `session: Session = Depends(get_session)`.
    This is FastAPI's "dependency injection": tests can swap in a different database.
    """
    with Session(engine) as session:
        yield session
