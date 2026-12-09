from collections.abc import Iterable

from app.models import LessonProgress, Progress, QuizAttempt


def summarize(attempts: Iterable[QuizAttempt]) -> Progress:
    """Turn a learner's quiz attempts into per-lesson progress.

    best_percent is the highest score, and a lesson stays passed once any attempt passed.
    """
    lessons: dict[str, LessonProgress] = {}
    for attempt in attempts:
        current = lessons.get(attempt.lesson_id)
        if current is None:
            lessons[attempt.lesson_id] = LessonProgress(
                best_percent=attempt.percent,
                passed=attempt.passed,
                attempts=1,
                last_attempt_at=attempt.created_at,
            )
        else:
            current.best_percent = max(current.best_percent, attempt.percent)
            current.passed = current.passed or attempt.passed
            current.attempts += 1
            current.last_attempt_at = max(current.last_attempt_at, attempt.created_at)
    return Progress(lessons=lessons)
