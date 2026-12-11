import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { primaryButton } from '../components/buttonStyles'
import { useAuth } from '../lib/useAuth'

// Keep in step with MIN_PASSWORD_LENGTH in backend/app/config.py (the server checks it too)
const MIN_PASSWORD_LENGTH = 12

// One page for both forms: /login and /signup.
export default function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const { user, signUp, logIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const isSignUp = mode === 'signup'

  if (user) {
    return (
      <>
        <h1 className="text-3xl font-bold">You're logged in</h1>
        <p className="mt-2 text-slate-400">
          Signed in as {user.email}.{' '}
          <Link to="/" className="text-sky-400 hover:underline">
            Continue studying
          </Link>
        </p>
      </>
    )
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault() // stop the browser reloading the page, which forms do by default
    setError(null)
    setBusy(true)
    try {
      await (isSignUp ? signUp(email, password) : logIn(email, password))
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      setBusy(false)
    }
  }

  const inputClass =
    'mt-1 block w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-50 focus:border-sky-400 focus:outline-none'

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold">{isSignUp ? 'Create an account' : 'Log in'}</h1>
      <p className="mt-2 text-slate-400">
        {isSignUp
          ? 'Save your progress and quiz history to an account, and pick up on any device. Progress you made in this browser comes with you.'
          : 'Welcome back. Progress you made in this browser as a guest will be added to your account.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-300">Email</span>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-300">Password</span>
          <input
            type="password"
            required
            minLength={isSignUp ? MIN_PASSWORD_LENGTH : undefined}
            // Tells password managers whether to fill in a saved password or suggest a new one
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
          {isSignUp && (
            <span className="mt-1 block text-xs text-slate-500">
              At least {MIN_PASSWORD_LENGTH} characters. A few random words make a strong one.
            </span>
          )}
        </label>

        {error && (
          <p role="alert" className="rounded-lg border border-rose-800 bg-rose-950/40 px-3 py-2 text-sm text-rose-300">
            {error}
          </p>
        )}

        <button type="submit" disabled={busy} className={`${primaryButton} w-full`}>
          {busy ? 'Please wait…' : isSignUp ? 'Sign up' : 'Log in'}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-400">
        {isSignUp ? 'Already have an account? ' : 'New here? '}
        <Link to={isSignUp ? '/login' : '/signup'} className="text-sky-400 hover:underline">
          {isSignUp ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </div>
  )
}
