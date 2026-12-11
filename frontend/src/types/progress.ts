// Shapes of progress data coming back from the backend API.

import type { Question } from './content'

export type LessonProgress = {
  bestPercent: number // highest quiz score so far, 0–100
  passed: boolean // passed at least once?
  attempts: number
  lastAttemptAt: string // ISO date/time
}

// quiz id (a lesson id or a domain review id) → progress
export type ProgressByLesson = Record<string, LessonProgress>

export type AttemptResult = {
  attemptId: number // open it again later at /history/<attemptId>
  correct: number
  total: number
  percent: number
  passed: boolean
}

// One row of the quiz history
export type AttemptSummary = {
  id: number
  quizId: string
  correct: number
  total: number
  percent: number
  passed: boolean
  createdAt: string // ISO date/time
}

export type ReviewedQuestion = {
  ref: string
  chosen: number | null // the learner's answer (null = skipped)
  question: Question | null // null if the question has since been removed from the content
}

// A saved quiz with every question and answer
export type AttemptDetail = AttemptSummary & {
  detailsSaved: boolean // false for attempts made before quiz history existed
  questions: ReviewedQuestion[]
}
