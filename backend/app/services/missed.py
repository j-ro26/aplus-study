from collections.abc import Iterable

from app.models import QuizAttempt
from app.services.quizzes import find_question


def missed_questions(attempts: Iterable[QuizAttempt]) -> list[str]:
    """The questions whose LATEST answer was wrong (or skipped), as references.

    Goes through the attempts from oldest to newest, remembering for each question whether the
    most recent answer was right. A question answered wrong, then right later, is no longer missed.
    Questions since removed from the content are left out.
    """
    latest_right: dict[str, bool] = {}
    for attempt in sorted(attempts, key=lambda a: (a.created_at, a.id or 0)):
        refs = attempt.question_ids or []  # very old attempts didn't save their questions
        answers = attempt.answers or []
        for ref, chosen in zip(refs, answers, strict=False):
            question = find_question(ref)
            if question is not None:
                latest_right[ref] = chosen == question.answer
    return [ref for ref, right in latest_right.items() if not right]
