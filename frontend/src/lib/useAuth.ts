import { createContext, useContext } from 'react'
import type { User } from '../types/auth'

export type AuthContextValue = {
  // 'checking' while a saved sign-in is being confirmed with the server at startup
  status: 'checking' | 'ready'
  user: User | null // null = studying as a guest
  learnerId: string // whose progress to load and save: the account's, or this browser's guest id
  signUp: (email: string, password: string) => Promise<void>
  logIn: (email: string, password: string) => Promise<void>
  logOut: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

// Any component inside <AuthProvider> (in Layout) calls this to see who's signed in.
export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside <AuthProvider>')
  return value
}
