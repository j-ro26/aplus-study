import { expect, test } from 'vitest'
import type { Question } from '../types/content'
import { type AnsweredQuestion, breakdownByLesson } from './lessonBreakdown'

// A question whose correct answer is choice 0
function q(lessonId?: string): Question {
  return {
    id: 'q',
    type: 'single',
    prompt: '?',
    choices: ['right', 'wrong'],
    answer: 0,
    explanation: '',
    lessonId,
  }
}

const right = 0
const wrong = 1

test('groups lesson quiz questions by the lesson in their ref', () => {
  const answered: AnsweredQuestion[] = [
    { ref: 'core1-2-01:q1', question: q(), chosen: right },
    { ref: 'core1-2-01:q2', question: q(), chosen: wrong },
    { ref: 'core1-2-03:q1', question: q(), chosen: right },
  ]

  const scores = breakdownByLesson(answered).map((s) => [s.lesson.id, s.correct, s.total])

  expect(scores).toEqual([
    ['core1-2-01', 1, 2],
    ['core1-2-03', 1, 1],
  ])
})

test('review questions count toward the lesson named in their lessonId', () => {
  const answered: AnsweredQuestion[] = [
    { ref: 'core1-2-review:q1', question: q('core1-2-06'), chosen: right },
    { ref: 'core1-2-06:q4', question: q(), chosen: right },
  ]

  expect(breakdownByLesson(answered)).toMatchObject([
    { lesson: { id: 'core1-2-06' }, correct: 2, total: 2, needsReview: false },
  ])
})

test('lessons below 80% need review and are listed first', () => {
  const answered: AnsweredQuestion[] = [
    { ref: 'core1-2-01:q1', question: q(), chosen: right }, // lesson order 1: 100%
    { ref: 'core1-2-08:q1', question: q(), chosen: right }, // lesson order 8: 50%
    { ref: 'core1-2-08:q2', question: q(), chosen: wrong },
  ]

  const scores = breakdownByLesson(answered)

  expect(scores.map((s) => [s.lesson.id, s.needsReview])).toEqual([
    ['core1-2-08', true],
    ['core1-2-01', false],
  ])
})

test('a skipped question counts as wrong', () => {
  const answered: AnsweredQuestion[] = [{ ref: 'core1-2-01:q1', question: q(), chosen: null }]

  expect(breakdownByLesson(answered)[0]).toMatchObject({ correct: 0, total: 1, needsReview: true })
})
