import importlib
from pathlib import Path

import pytest
from alembic.autogenerate import compare_metadata
from alembic.migration import MigrationContext
from sqlalchemy import inspect
from sqlmodel import SQLModel, create_engine

import app.config
import app.models  # noqa: F401 — registers the tables
from app.database import run_migrations


def differences(engine) -> list:  # noqa: ANN001
    """What's different between the real tables and our models (empty = they match)."""
    with engine.connect() as connection:
        return compare_metadata(MigrationContext.configure(connection), SQLModel.metadata)


def test_migrations_build_tables_matching_the_models(tmp_path: Path) -> None:
    # tmp_path: pytest gives each test its own empty folder, deleted afterwards
    engine = create_engine(f"sqlite:///{tmp_path / 'new.db'}")
    run_migrations(engine)
    assert differences(engine) == []
    assert "alembic_version" in inspect(engine).get_table_names()


def test_a_database_from_before_alembic_keeps_its_data(tmp_path: Path) -> None:
    # The old way: tables made straight from the models, with no migration record
    engine = create_engine(f"sqlite:///{tmp_path / 'old.db'}")
    SQLModel.metadata.create_all(engine)
    with engine.begin() as connection:
        connection.exec_driver_sql(
            "INSERT INTO quizattempt"
            " (learner_id, lesson_id, correct, total, percent, passed, created_at) VALUES"
            " ('0123456789abcdef0123456789abcdef', 'core1-2-01', 12, 12, 100, 1, '2026-12-01')"
        )

    run_migrations(engine)
    run_migrations(engine)  # running again (every server start) changes nothing

    assert differences(engine) == []
    with engine.connect() as connection:
        assert connection.exec_driver_sql("SELECT count(*) FROM quizattempt").scalar() == 1


@pytest.mark.parametrize(
    ("given", "expected"),
    [
        ("postgresql://u:p@host/db", "postgresql+psycopg://u:p@host/db"),
        ("postgres://u:p@host/db", "postgresql+psycopg://u:p@host/db"),
        ("sqlite:///x.db", "sqlite:///x.db"),
        # Quotes and spaces pasted along with the address are removed
        ('"postgresql://u:p@host/db"', "postgresql+psycopg://u:p@host/db"),
        ("  'postgresql://u:p@host/db' ", "postgresql+psycopg://u:p@host/db"),
    ],
)
def test_database_url_uses_the_psycopg_driver(
    monkeypatch: pytest.MonkeyPatch, given: str, expected: str
) -> None:
    # monkeypatch: set an environment variable just for this test
    monkeypatch.setenv("DATABASE_URL", given)
    assert app.config._database_url() == expected


def test_postgres_requires_a_jwt_secret(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("DATABASE_URL", "postgresql://u:p@host/db")
    monkeypatch.delenv("JWT_SECRET", raising=False)
    with pytest.raises(RuntimeError, match="JWT_SECRET"):
        importlib.reload(app.config)
    # Put the normal settings back for the other tests
    monkeypatch.undo()
    importlib.reload(app.config)


def test_render_requires_a_database_url(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("RENDER", "true")
    monkeypatch.delenv("DATABASE_URL", raising=False)
    with pytest.raises(RuntimeError, match="DATABASE_URL"):
        app.config._database_url()


def test_without_render_a_missing_database_url_means_sqlite(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.delenv("RENDER", raising=False)
    monkeypatch.delenv("DATABASE_URL", raising=False)
    assert app.config._database_url().startswith("sqlite:///")
