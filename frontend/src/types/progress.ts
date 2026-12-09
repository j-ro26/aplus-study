// Shapes of progress data coming back from the backend API.

export type LessonProgress = {
  bestPercent: number // highest quiz score so far, 0–100
  passed: boolean // passed at least once?
  attempts: number
  lastAttemptAt: string // ISO date/time
}

export type ProgressByLesson = Record<string, LessonProgress> // lessonId → progress

export type AttemptResult = {
  correct: number
  total: number
  percent: number
  passed: boolean
}
