// Loads quiz history from the backend for the history pages.

import { useEffect, useState } from 'react'
import type { AttemptDetail, AttemptSummary } from '../types/progress'
import { fetchAttempt, fetchAttempts, fetchMissed } from './api'
import { useAuth } from './useAuth'

export type Loadable<T> =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'ready'; data: T }

// Runs `load` when the page opens (and again if `key` changes), tracking loading and errors.
// A `key` of null means "wait": it stays loading until the key is set.
function useLoad<T>(load: () => Promise<T>, key: unknown): Loadable<T> {
  const [state, setState] = useState<{ key: unknown; value: Loadable<T> }>({
    key,
    value: { status: 'loading' },
  })

  useEffect(() => {
    if (key === null) return // not ready to load yet (still checking who's signed in)
    let cancelled = false // ignore the answer if the page closed meanwhile
    load().then(
      (data) => {
        if (!cancelled) setState({ key, value: { status: 'ready', data } })
      },
      (err: unknown) => {
        if (!cancelled) {
          const error = err instanceof Error ? err.message : String(err)
          setState({ key, value: { status: 'error', error } })
        }
      },
    )
    return () => {
      cancelled = true
    }
    // `load` is a new function on every render, so only `key` decides when to reload
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  // While a new key is loading, don't show the old key's data
  return state.key === key ? state.value : { status: 'loading' }
}

// Both reload when someone signs in or out, because the learner id changes.
export function useAttemptList(): Loadable<AttemptSummary[]> {
  const { status, learnerId } = useAuth()
  return useLoad(
    () => fetchAttempts(learnerId),
    status === 'checking' ? null : learnerId,
  )
}

export function useAttemptDetail(attemptId: number): Loadable<AttemptDetail> {
  const { status, learnerId } = useAuth()
  return useLoad(
    () => fetchAttempt(learnerId, attemptId),
    status === 'checking' ? null : `${learnerId}:${attemptId}`,
  )
}

// The learner's missed questions. Change `round` to load the list again (e.g. after a practice round).
export function useMissedQuestions(round: number): Loadable<string[]> {
  const { status, learnerId } = useAuth()
  return useLoad(
    () => fetchMissed(learnerId),
    status === 'checking' ? null : `${learnerId}:${round}`,
  )
}
