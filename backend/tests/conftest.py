from collections.abc import Iterator

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.pool import StaticPool
from sqlmodel import Session, SQLModel, create_engine

from app.database import get_session
from app.main import app

# conftest.py is a special pytest file: "fixtures" defined here can be used by any test
# just by naming them as a parameter, e.g. `def test_something(client): ...`


@pytest.fixture
def session() -> Iterator[Session]:
    """A brand-new, empty database in memory for each test."""
    engine = create_engine(
        "sqlite://",  # no file name = in memory
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,  # share one connection so every session sees the same data
    )
    SQLModel.metadata.create_all(engine)
    with Session(engine) as session:
        yield session


@pytest.fixture
def client(session: Session) -> Iterator[TestClient]:
    """A test client whose requests use the test database instead of the real one."""
    app.dependency_overrides[get_session] = lambda: session
    yield TestClient(app)
    app.dependency_overrides.clear()
