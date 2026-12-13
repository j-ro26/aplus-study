import { Link, Outlet, ScrollRestoration, useNavigate } from 'react-router'
import { AuthProvider } from '../lib/auth'
import { ProgressProvider } from '../lib/progress'
import { useAuth } from '../lib/useAuth'
import { useProgress } from '../lib/useProgress'

// The frame around every page. <Outlet /> is where the current page appears.
export default function Layout() {
  return (
    // AuthProvider goes outside ProgressProvider: progress needs to know who's signed in
    <AuthProvider>
      <ProgressProvider>
        {/* Starts each new page at the top (and puts you back where you were when you press Back) */}
        <ScrollRestoration />
        <div className="min-h-screen bg-slate-950 text-slate-50">
          {/* print:hidden — leave the site header off printed pages and PDFs */}
          <header className="border-b border-slate-800 bg-slate-900 print:hidden">
            <nav className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
              <Link to="/" className="flex items-center gap-2 text-lg font-bold text-slate-50">
                {/* A terminal-style prompt for the "coding" look; hidden from screen readers */}
                <span aria-hidden="true" className="font-mono text-emerald-400">
                  &gt;_
                </span>
                A+ Study
              </Link>
              <div className="flex items-center gap-4 text-sm font-medium">
                <Link to="/missed" className="text-slate-300 hover:text-sky-300">
                  Missed questions
                </Link>
                <Link to="/history" className="text-slate-300 hover:text-sky-300">
                  Quiz history
                </Link>
                <AccountLinks />
              </div>
            </nav>
          </header>
          <ServerStatusBanner />
          <main className="mx-auto max-w-3xl px-4 py-8">
            <Outlet />
          </main>
        </div>
      </ProgressProvider>
    </AuthProvider>
  )
}

// "Log in / Sign up" for guests; the email and "Log out" for signed-in users.
function AccountLinks() {
  const { status, user, logOut } = useAuth()
  const navigate = useNavigate()
  if (status === 'checking') return null

  if (user) {
    return (
      <>
        <span className="hidden text-slate-400 sm:inline">{user.email}</span>
        <button
          type="button"
          onClick={() => {
            logOut()
            navigate('/')
          }}
          className="text-slate-300 hover:text-sky-300"
        >
          Log out
        </button>
      </>
    )
  }
  return (
    <>
      <Link to="/login" className="text-slate-300 hover:text-sky-300">
        Log in
      </Link>
      <Link to="/signup" className="rounded-md bg-sky-400 px-3 py-1.5 text-slate-950 hover:bg-sky-300">
        Sign up
      </Link>
    </>
  )
}

// Warns when the backend can't be reached: lessons still work, but progress can't be saved.
function ServerStatusBanner() {
  const { status, error, retry } = useProgress()
  if (status !== 'error') return null

  return (
    <div role="alert" className="border-b border-amber-800 bg-amber-950/40 print:hidden">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-3 px-4 py-3 text-sm text-amber-200">
        <span className="flex-1">
          <strong>Progress unavailable.</strong> {error} Lessons still work, but quiz results won't be
          saved.
        </span>
        <button
          type="button"
          onClick={retry}
          className="rounded border border-amber-600 bg-slate-900 px-3 py-1 font-medium hover:bg-amber-900/40"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
