"""Alembic runs this file for every migration command. It connects Alembic to our app:
which database to use (DATABASE_URL) and what the tables should look like (our SQLModel classes)."""

from alembic import context
from sqlmodel import SQLModel

import app.models  # noqa: F401 — importing the models registers their tables in SQLModel.metadata
from app.database import engine

# What the tables SHOULD look like. `alembic revision --autogenerate` compares this with the
# real database and writes a migration for the differences.
target_metadata = SQLModel.metadata


def run_migrations() -> None:
    # The app may hand us an open connection (see run_migrations in app/database.py);
    # otherwise (running `alembic` from the terminal) we open one ourselves.
    connection = context.config.attributes.get("connection")
    if connection is not None:
        _run(connection)
    else:
        with engine.begin() as connection:
            _run(connection)


def _run(connection) -> None:  # noqa: ANN001
    context.configure(
        connection=connection,
        target_metadata=target_metadata,
        render_as_batch=True,  # lets SQLite change columns too (it can't ALTER most of them)
    )
    with context.begin_transaction():
        context.run_migrations()


run_migrations()
