// Loads the learner's progress from the backend once and shares it with every page.
//
// React "context" lets any component read shared data without passing it down through every
// level: <ProgressProvider> holds the data, and any page inside it calls useProgress()
// (defined in useProgress.ts).

import { type ReactNode, useCallback, useEffect, useState } from 'react'
import type { ProgressByLesson } from '../types/progress'
import { fetchProgress, submitAttempt } from './api'
import { getLearnerId } from './learner'
import { ProgressContext, type ProgressContextValue } from './useProgress'

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ProgressContextValue['status']>('loading')
  const [error, setError] = useState<string | null>(null)
  const [lessons, setLessons] = useState<ProgressByLesson>({})
  const [attempt, setAttempt] = useState(0) // bumping this re-runs the effect below

  const loaded = useCallback((data: ProgressByLesson) => {
    setLessons(data)
    setStatus('ready')
    setError(null)
  }, [])

  // useEffect runs code after the page draws — the usual place to fetch data.
  useEffect(() => {
    let cancelled = false // ignore the answer if the component went away meanwhile
    fetchProgress(getLearnerId()).then(
      (data) => {
        if (!cancelled) loaded(data)
      },
      (err: unknown) => {
        if (!cancelled) {
          setStatus('error')
          setError(err instanceof Error ? err.message : String(err))
        }
      },
    )
    return () => {
      cancelled = true
    }
  }, [attempt, loaded])

  const retry = useCallback(() => {
    setStatus('loading')
    setAttempt((n) => n + 1)
  }, [])

  const submitQuiz = useCallback(
    async (quizId: string, questionRefs: string[], answers: (number | null)[]) => {
      const learnerId = getLearnerId()
      const result = await submitAttempt(learnerId, quizId, questionRefs, answers)
      // Refresh progress in the background so ✓ marks and progress bars update
      fetchProgress(learnerId).then(loaded, () => {})
      return result
    },
    [loaded],
  )

  return (
    <ProgressContext.Provider value={{ status, error, lessons, submitQuiz, retry }}>
      {children}
    </ProgressContext.Provider>
  )
}
