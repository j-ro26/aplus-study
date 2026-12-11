// Decides which questions a quiz asks, and in what order.

import type { AskedQuestion, DomainReview, Quiz } from '../types/content'
import { getLessonsInDomain, getQuiz, questionRef } from './content'
import { shuffledIndexes } from './shuffle'

// A lesson quiz asks all its questions, in file order.
export function lessonQuestions(quiz: Quiz): AskedQuestion[] {
  return quiz.questions.map((question) => ({
    ref: questionRef(quiz.lessonId, question.id),
    question,
  }))
}

// Every question from the lesson quizzes in a domain.
export function domainLessonQuestions(examId: string, domainSlug: string): AskedQuestion[] {
  return getLessonsInDomain(examId, domainSlug).flatMap((lesson) => {
    const quiz = getQuiz(lesson.id)
    return quiz ? lessonQuestions(quiz) : []
  })
}

// A domain review asks all of its own questions plus `fromLessons` random lesson questions,
// mixed together in random order — so each attempt is a little different.
export function pickReviewQuestions(
  review: DomainReview,
  random: () => number = Math.random,
): AskedQuestion[] {
  const own = review.questions.map((question) => ({
    ref: questionRef(review.id, question.id),
    question,
  }))
  const pool = domainLessonQuestions(review.exam, review.domain)
  const fromLessons = shuffledIndexes(pool.length, random)
    .slice(0, review.fromLessons)
    .map((i) => pool[i])

  const all = [...own, ...fromLessons]
  return shuffledIndexes(all.length, random).map((i) => all[i])
}
