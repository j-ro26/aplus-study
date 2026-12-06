import type { Question } from '../types/content'

// You need at least this share of answers right to pass a lesson's quiz.
export const PASS_MARK = 0.8

export type QuizResult = {
  correct: number
  total: number
  percent: number // rounded, for display: 0–100
  passed: boolean
}

// `answers[i]` is the choice picked for `questions[i]`, or null if it was skipped.
export function scoreQuiz(questions: Question[], answers: (number | null)[]): QuizResult {
  const total = questions.length
  const correct = questions.filter((question, i) => answers[i] === question.answer).length
  const share = total === 0 ? 0 : correct / total

  return {
    correct,
    total,
    percent: Math.round(share * 100),
    passed: total > 0 && share >= PASS_MARK,
  }
}
