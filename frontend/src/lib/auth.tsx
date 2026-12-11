// Keeps track of who's signed in and shares it with every page (read it with useAuth()).
//
// Signing in gives the browser a token, saved in localStorage so the user stays signed in
// between visits. At startup we ask the server whether the saved token still works.

import { type ReactNode, useCallback, useEffect, useState } from 'react'
import type { AuthResult, User } from '../types/auth'
import { ApiError, fetchMe, logIn as apiLogIn, signUp as apiSignUp } from './api'
import { clearToken, getLearnerId, getToken, resetGuestId, saveToken } from './learner'
import { AuthContext } from './useAuth'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  // Only check with the server if there's a saved token; otherwise we already know: a guest
  const [status, setStatus] = useState<'checking' | 'ready'>(() =>
    getToken() ? 'checking' : 'ready',
  )

  useEffect(() => {
    if (!getToken()) return
    let cancelled = false
    fetchMe().then(
      (me) => {
        if (cancelled) return
        setUser(me)
        setStatus('ready')
      },
      (err: unknown) => {
        if (cancelled) return
        // 401 = the token expired or isn't valid any more: forget it and continue as a guest.
        // Any other error (e.g. the server is down): keep the token to try again next visit.
        if (err instanceof ApiError && err.status === 401) clearToken()
        setStatus('ready')
      },
    )
    return () => {
      cancelled = true
    }
  }, [])

  // After signing up or logging in: remember the token. The guest's progress has moved into
  // the account, so the next guest (after logging out) gets a fresh id.
  const signedIn = useCallback((result: AuthResult) => {
    saveToken(result.token)
    resetGuestId()
    setUser(result.user)
  }, [])

  const signUp = useCallback(
    async (email: string, password: string) => {
      signedIn(await apiSignUp(email, password, getLearnerId()))
    },
    [signedIn],
  )

  const logIn = useCallback(
    async (email: string, password: string) => {
      signedIn(await apiLogIn(email, password, getLearnerId()))
    },
    [signedIn],
  )

  const logOut = useCallback(() => {
    clearToken()
    resetGuestId()
    setUser(null)
  }, [])

  const learnerId = user?.learnerId ?? getLearnerId()

  return (
    <AuthContext.Provider value={{ status, user, learnerId, signUp, logIn, logOut }}>
      {children}
    </AuthContext.Provider>
  )
}
