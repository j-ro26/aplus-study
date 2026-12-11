// Loads quiz history from the backend for the history pages.

import { useEffect, useState } from 'react'
import type { AttemptDetail, AttemptSummary } from '../types/progress'
import { fetchAttempt, fetchAttempts } from './api'
import { getLearnerId } from './learner'

export type Loadable<T> =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'ready'; data: T }

// Runs `load` when the page opens (and again if `key` changes), tracking loading and errors.
function useLoad<T>(load: () => Promise<T>, key: unknown): Loadable<T> {
  const [state, setState] = useState<{ key: unknown; value: Loadable<T> }>({
    key,
    value: { status: 'loading' },
  })

  useEffect(() => {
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

export function useAttemptList(): Loadable<AttemptSummary[]> {
  return useLoad(() => fetchAttempts(getLearnerId()), 'all')
}

export function useAttemptDetail(attemptId: number): Loadable<AttemptDetail> {
  return useLoad(() => fetchAttempt(getLearnerId(), attemptId), attemptId)
}
