import json
from functools import cache
from pathlib import Path

from pydantic import BaseModel

from app.config import CONTENT_DIR

# The same *.quiz.json files the frontend uses. The server reads them so it can
# grade answers itself instead of trusting a score sent by the browser.


class Question(BaseModel):
    id: str
    type: str
    prompt: str
    choices: list[str]
    answer: int
    explanation: str


class Quiz(BaseModel):
    lessonId: str  # camelCase to match the JSON files
    questions: list[Question]


@cache  # read the files once, then reuse the result
def load_quizzes(content_dir: Path = CONTENT_DIR) -> dict[str, Quiz]:
    """Return every quiz, keyed by lesson id."""
    quizzes: dict[str, Quiz] = {}
    for path in content_dir.rglob("*.quiz.json"):
        quiz = Quiz.model_validate(json.loads(path.read_text(encoding="utf-8")))
        quizzes[quiz.lessonId] = quiz
    return quizzes


def get_quiz(lesson_id: str) -> Quiz | None:
    return load_quizzes().get(lesson_id)
