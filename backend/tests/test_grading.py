import pytest

from app.services.grading import grade
from app.services.quizzes import Question, Quiz, load_quizzes


def make_quiz(correct_answers: list[int]) -> Quiz:
    """A quiz whose question i has correct choice correct_answers[i]."""
    questions = [
        Question(
            id=f"q{i}",
            type="single",
            prompt="?",
            choices=["A", "B", "C", "D"],
            answer=a,
            explanation="",
        )
        for i, a in enumerate(correct_answers)
    ]
    return Quiz(lessonId="test-lesson", questions=questions)


QUIZ = make_quiz([0, 1, 2, 3, 0])


def test_all_correct_passes() -> None:
    result = grade(QUIZ, [0, 1, 2, 3, 0])

    assert (result.correct, result.total, result.percent, result.passed) == (5, 5, 100, True)


def test_exactly_80_percent_passes() -> None:
    assert grade(QUIZ, [0, 1, 2, 3, 1]).passed is True


def test_below_80_percent_fails() -> None:
    result = grade(QUIZ, [0, 1, 2, 0, 1])

    assert (result.correct, result.percent, result.passed) == (3, 60, False)


def test_skipped_answers_count_as_wrong() -> None:
    assert grade(QUIZ, [0, None, None, None, None]).correct == 1


def test_wrong_number_of_answers_is_an_error() -> None:
    with pytest.raises(ValueError):
        grade(QUIZ, [0, 1])


def test_real_quiz_files_load() -> None:
    quizzes = load_quizzes()

    assert "core1-2-01" in quizzes
    assert len(quizzes["core1-2-01"].questions) > 0
