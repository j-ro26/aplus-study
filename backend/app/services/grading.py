from app.config import PASS_MARK
from app.models import Score
from app.services.quizzes import Question


def grade(questions: list[Question], answers: list[int | None]) -> Score:
    """Score a quiz. `answers[i]` is the choice picked for questions[i] (None = skipped)."""
    total = len(questions)
    correct = sum(
        1 for question, answer in zip(questions, answers, strict=True) if answer == question.answer
    )
    share = correct / total if total else 0

    return Score(
        correct=correct,
        total=total,
        percent=round(share * 100),
        passed=total > 0 and share >= PASS_MARK,
    )
