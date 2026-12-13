import pytest

from app.services.grading import grade
from app.services.quizzes import Question, load_quiz_specs


def make_questions(correct_answers: list[int]) -> list[Question]:
    """Questions where question i has correct choice correct_answers[i]."""
    return [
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


QUESTIONS = make_questions([0, 1, 2, 3, 0])


def test_all_correct_passes() -> None:
    result = grade(QUESTIONS, [0, 1, 2, 3, 0])

    assert (result.correct, result.total, result.percent, result.passed) == (5, 5, 100, True)


def test_exactly_80_percent_passes() -> None:
    assert grade(QUESTIONS, [0, 1, 2, 3, 1]).passed is True


def test_below_80_percent_fails() -> None:
    result = grade(QUESTIONS, [0, 1, 2, 0, 1])

    assert (result.correct, result.percent, result.passed) == (3, 60, False)


def test_skipped_answers_count_as_wrong() -> None:
    assert grade(QUESTIONS, [0, None, None, None, None]).correct == 1


def test_wrong_number_of_answers_is_an_error() -> None:
    with pytest.raises(ValueError):
        grade(QUESTIONS, [0, 1])


def test_real_quiz_files_load() -> None:
    specs = load_quiz_specs()

    assert len(specs["core1-2-01"].required) > 0
    assert "core1-2-01:q1" in specs["core1-2-01"].required


def test_domain_review_draws_from_its_own_domain_only() -> None:
    review = load_quiz_specs()["core1-2-review"]

    assert review.pools[0].pick > 0
    assert len(review.required) > 0
    # Every pool question comes from a Networking lesson (ids core1-2-NN)
    assert all(ref.startswith("core1-2-") for ref in review.pools[0].questions)
    assert not any(ref.startswith("core1-2-review") for ref in review.pools[0].questions)
