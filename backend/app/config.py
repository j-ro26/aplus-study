import os
from pathlib import Path

# Settings in one place. Each can be overridden with an environment variable when deploying.

BACKEND_DIR = Path(__file__).resolve().parent.parent  # .../aplus-study/backend

# Where the lesson and quiz files live (shared with the frontend)
CONTENT_DIR = Path(os.environ.get("CONTENT_DIR", BACKEND_DIR.parent / "content"))

# SQLite keeps the whole database in this one file. Phase 5 will point this at PostgreSQL.
DATABASE_URL = os.environ.get("DATABASE_URL", f"sqlite:///{BACKEND_DIR / 'aplus.db'}")

# Websites allowed to call this API from a browser (see CORS in main.py)
ALLOWED_ORIGINS = os.environ.get("ALLOWED_ORIGINS", "http://localhost:5173").split(",")

# Share of answers needed to pass a lesson's quiz
PASS_MARK = 0.8
