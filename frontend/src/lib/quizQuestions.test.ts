import { describe, expect, test } from 'vitest'
import { getDomainReview, getQuiz } from './content'
import { domainLessonQuestions, lessonQuestions, pickReviewQuestions } from './quizQuestions'

describe('lessonQuestions', () => {
  test('asks every question in order, with refs like "core1-2-01:q1"', () => {
    const quiz = getQuiz('core1-2-01')!
    const asked = lessonQuestions(quiz)

    expect(asked.map((a) => a.question)).toEqual(quiz.questions)
    expect(asked[0].ref).toBe('core1-2-01:q1')
  })
})

describe('pickReviewQuestions', () => {
  const review = getDomainReview('core1', '2-networking')!

  test('asks every review question plus the right number of lesson questions', () => {
    const asked = pickReviewQuestions(review)
    const refs = asked.map((a) => a.ref)

    expect(asked).toHaveLength(review.questions.length + review.fromLessons)
    expect(new Set(refs).size).toBe(refs.length) // no repeats
    for (const question of review.questions) {
      expect(refs).toContain(`core1-2-review:${question.id}`)
    }
  })

  test('lesson questions come only from the same domain', () => {
    const domainRefs = domainLessonQuestions('core1', '2-networking').map((a) => a.ref)
    const fromLessons = pickReviewQuestions(review).filter((a) => !a.ref.startsWith(review.id))

    expect(fromLessons).toHaveLength(review.fromLessons)
    for (const asked of fromLessons) expect(domainRefs).toContain(asked.ref)
  })

  test('picks different lesson questions on different attempts', () => {
    const picks = new Set<string>()
    for (let i = 0; i < 20; i++) {
      for (const asked of pickReviewQuestions(review)) picks.add(asked.ref)
    }
    expect(picks.size).toBeGreaterThan(review.questions.length + review.fromLessons)
  })
})
