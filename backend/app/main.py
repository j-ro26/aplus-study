from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import ALLOWED_ORIGINS
from app.database import run_migrations
from app.routers import auth, progress


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    """Code that runs once when the server starts (before `yield`) and stops (after)."""
    run_migrations()  # create or update the database tables
    yield


app = FastAPI(title="A+ Study API", lifespan=lifespan)

# CORS: browsers block a page from calling a server on a different address
# unless the server allows it. This lets the frontend dev server call us.
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(progress.router)


@app.get("/health")
def health() -> dict[str, str]:
    """Simple check that the server is running."""
    return {"status": "ok"}
