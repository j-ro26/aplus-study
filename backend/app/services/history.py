from app.models import AttemptDetail, QuizAttempt, ReviewedQuestion
from app.services.quizzes import find_question


def review_attempt(attempt: QuizAttempt) -> AttemptDetail:
    """Rebuild a saved attempt: each question it asked, with the learner's answer."""
    refs = attempt.question_ids or []
    answers = attempt.answers or []
    questions = [
        ReviewedQuestion(question_id=ref, chosen=chosen, question=find_question(ref))
        for ref, chosen in zip(refs, answers, strict=False)
    ]
    assert attempt.id is not None
    return AttemptDetail(
        id=attempt.id,
        lesson_id=attempt.lesson_id,
        created_at=attempt.created_at,
        correct=attempt.correct,
        total=attempt.total,
        percent=attempt.percent,
        passed=attempt.passed,
        details_saved=attempt.question_ids is not None,
        questions=questions,
    )
