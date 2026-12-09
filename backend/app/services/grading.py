from app.config import PASS_MARK
from app.models import AttemptResult
from app.services.quizzes import Quiz


def grade(quiz: Quiz, answers: list[int | None]) -> AttemptResult:
    """Score a quiz. `answers[i]` is the choice picked for question i (None = skipped)."""
    total = len(quiz.questions)
    correct = sum(
        1
        for question, answer in zip(quiz.questions, answers, strict=True)
        if answer == question.answer
    )
    share = correct / total if total else 0

    return AttemptResult(
        lesson_id=quiz.lessonId,
        correct=correct,
        total=total,
        percent=round(share * 100),
        passed=total > 0 and share >= PASS_MARK,
    )
