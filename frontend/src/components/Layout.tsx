import { useState } from 'react'
import { Link, Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router'
import { AuthProvider } from '../lib/auth'
import { ProgressProvider } from '../lib/progress'
import { useAuth } from '../lib/useAuth'
import { useKeepServerAwake } from '../lib/useKeepServerAwake'
import { useProgress } from '../lib/useProgress'

// The frame around every page. <Outlet /> is where the current page appears.
export default function Layout() {
  useKeepServerAwake() // stops the free server online falling asleep mid-quiz

  return (
    // AuthProvider goes outside ProgressProvider: progress needs to know who's signed in
    <AuthProvider>
      <ProgressProvider>
        {/* Starts each new page at the top (and puts you back where you were when you press Back) */}
        <ScrollRestoration />
        <div className="min-h-screen bg-slate-950 text-slate-50">
          {/* print:hidden — leave the site header off printed pages and PDFs */}
          <header className="border-b border-slate-800 bg-slate-900 print:hidden">
            <SiteNav />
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

// The top bar. On wide screens (md: 768px and up) the links sit in one row.
// On phones they're hidden behind a "Menu" button, which opens them as a list below.
function SiteNav() {
  const { pathname } = useLocation()
  // Remember WHICH page the menu was opened on. Going to another page closes it automatically,
  // because then the pathname no longer matches.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  return (
    <nav className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-4 px-4 py-3">
      <Link to="/" className="flex items-center gap-2 text-lg font-bold whitespace-nowrap text-slate-50">
        {/* A terminal-style prompt for the "coding" look; hidden from screen readers */}
        <span aria-hidden="true" className="font-mono text-emerald-400">
          &gt;_
        </span>
        A+ Study
      </Link>
      <button
        type="button"
        onClick={() => setOpenOn(open ? null : pathname)}
        aria-expanded={open} // tells screen readers whether the menu is open
        aria-controls="site-menu"
        className="rounded-md border border-slate-700 px-3 py-1.5 text-sm font-medium text-slate-200 md:hidden"
      >
        {open ? '✕ Close' : '☰ Menu'}
      </button>
      {/* Phones: hidden until the menu is opened, then a full-width column.
          md and up: always shown, as a row. */}
      <div
        id="site-menu"
        className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 pt-3 text-base font-medium md:flex md:w-auto md:flex-row md:items-center md:gap-4 md:pt-0 md:text-sm`}
      >
        <Link to="/missed" className={navLink}>
          Missed questions
        </Link>
        <Link to="/history" className={navLink}>
          Quiz history
        </Link>
        <AccountLinks />
      </div>
    </nav>
  )
}

// Roomy tap targets on phones (py-2), plain text links on wide screens
const navLink = 'py-2 text-slate-300 hover:text-sky-300 md:py-0'

// "Log in / Sign up" for guests; the email and "Log out" for signed-in users.
function AccountLinks() {
  const { status, user, logOut } = useAuth()
  const navigate = useNavigate()
  if (status === 'checking') return null

  if (user) {
    return (
      <>
        {/* truncate: cut a very long email short with "…" so it can't push the bar wider */}
        <span className="truncate py-2 text-slate-400 md:max-w-48 md:py-0">{user.email}</span>
        <button
          type="button"
          onClick={() => {
            logOut()
            navigate('/')
          }}
          className={`text-left ${navLink}`}
        >
          Log out
        </button>
      </>
    )
  }
  return (
    <>
      <Link to="/login" className={navLink}>
        Log in
      </Link>
      <Link
        to="/signup"
        className="mt-1 self-start rounded-md bg-sky-400 px-3 py-1.5 text-slate-950 hover:bg-sky-300 md:mt-0"
      >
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
