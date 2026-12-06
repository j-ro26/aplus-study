import { describe, expect, test } from 'vitest'
import type { Question } from '../types/content'
import { scoreQuiz } from './scoring'

// Five questions whose correct answers are choices 0, 1, 2, 3, 0
const questions: Question[] = [0, 1, 2, 3, 0].map((answer, i) => ({
  id: `q${i + 1}`,
  type: 'single',
  prompt: 'Question?',
  choices: ['A', 'B', 'C', 'D'],
  answer,
  explanation: '',
}))

describe('scoreQuiz', () => {
  test('all correct is 100% and passes', () => {
    expect(scoreQuiz(questions, [0, 1, 2, 3, 0])).toEqual({ correct: 5, total: 5, percent: 100, passed: true })
  })

  test('exactly 80% passes', () => {
    expect(scoreQuiz(questions, [0, 1, 2, 3, 1])).toEqual({ correct: 4, total: 5, percent: 80, passed: true })
  })

  test('below 80% fails', () => {
    expect(scoreQuiz(questions, [0, 1, 2, 0, 1])).toEqual({ correct: 3, total: 5, percent: 60, passed: false })
  })

  test('skipped answers count as wrong', () => {
    expect(scoreQuiz(questions, [0, null, null, null, null]).correct).toBe(1)
  })

  test('6 of 7 passes but 5 of 7 (71%) fails', () => {
    const seven = [...questions, questions[0], questions[1]]
    expect(scoreQuiz(seven, [0, 1, 2, 3, 0, 0, 0]).passed).toBe(true)
    expect(scoreQuiz(seven, [0, 1, 2, 3, 1, 0, 0]).passed).toBe(false)
  })

  test('an empty quiz does not pass', () => {
    expect(scoreQuiz([], [])).toEqual({ correct: 0, total: 0, percent: 0, passed: false })
  })
})
