import { createContext, useContext } from 'react'
import type { AttemptResult, ProgressByLesson } from '../types/progress'

// For display only — the backend decides pass/fail (PASS_MARK in backend/app/config.py).
export const PASS_PERCENT = 80

export type ProgressContextValue = {
  status: 'loading' | 'ready' | 'error'
  error: string | null
  lessons: ProgressByLesson
  submitQuiz: (lessonId: string, answers: (number | null)[]) => Promise<AttemptResult>
  retry: () => void
}

export const ProgressContext = createContext<ProgressContextValue | null>(null)

// Any page inside <ProgressProvider> calls this to read progress or submit a quiz.
export function useProgress(): ProgressContextValue {
  const value = useContext(ProgressContext)
  if (!value) throw new Error('useProgress must be used inside <ProgressProvider>')
  return value
}
