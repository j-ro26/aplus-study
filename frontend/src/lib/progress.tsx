// Loads the learner's progress from the backend once and shares it with every page.
//
// React "context" lets any component read shared data without passing it down through every
// level: <ProgressProvider> holds the data, and any page inside it calls useProgress()
// (defined in useProgress.ts).

import { type ReactNode, useCallback, useEffect, useState } from 'react'
import type { ProgressByLesson } from '../types/progress'
import { ApiError, fetchProgress, submitAttempt } from './api'
import { useAuth } from './useAuth'
import { ProgressContext, type ProgressContextValue } from './useProgress'

export function ProgressProvider({ children }: { children: ReactNode }) {
  // Whose progress: the signed-in account's, or this browser's guest id (see lib/auth.tsx)
  const { status: authStatus, learnerId, logOut } = useAuth()
  const [status, setStatus] = useState<ProgressContextValue['status']>('loading')
  const [error, setError] = useState<string | null>(null)
  const [lessons, setLessons] = useState<ProgressByLesson>({})
  const [attempt, setAttempt] = useState(0) // bumping this re-runs the effect below
  const [loadedFor, setLoadedFor] = useState(learnerId) // whose progress is in `lessons`

  // Someone else signed in or out: forget the old progress while the new one loads.
  // (Updating state during render like this is React's recommended way to reset on a change.)
  if (loadedFor !== learnerId) {
    setLoadedFor(learnerId)
    setLessons({})
    setStatus('loading')
  }

  const loaded = useCallback((data: ProgressByLesson) => {
    setLessons(data)
    setStatus('ready')
    setError(null)
  }, [])

  // useEffect runs code after the page draws — the usual place to fetch data.
  useEffect(() => {
    if (authStatus === 'checking') return // wait until we know who's signed in
    let cancelled = false // ignore the answer if the component went away meanwhile
    fetchProgress(learnerId).then(
      (data) => {
        if (!cancelled) loaded(data)
      },
      (err: unknown) => {
        if (cancelled) return
        // 401: the sign-in expired. Log out; progress then reloads as a guest.
        if (err instanceof ApiError && err.status === 401) {
          logOut()
          return
        }
        setStatus('error')
        setError(err instanceof Error ? err.message : String(err))
      },
    )
    return () => {
      cancelled = true
    }
  }, [attempt, loaded, authStatus, learnerId, logOut])

  const retry = useCallback(() => {
    setStatus('loading')
    setAttempt((n) => n + 1)
  }, [])

  const submitQuiz = useCallback(
    async (quizId: string, questionRefs: string[], answers: (number | null)[]) => {
      const result = await submitAttempt(learnerId, quizId, questionRefs, answers)
      // Refresh progress in the background so ✓ marks and progress bars update
      fetchProgress(learnerId).then(loaded, () => {})
      return result
    },
    [loaded, learnerId],
  )

  return (
    <ProgressContext.Provider value={{ status, error, lessons, submitQuiz, retry }}>
      {children}
    </ProgressContext.Provider>
  )
}
