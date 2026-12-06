import { Link, Outlet } from 'react-router'
import { ProgressProvider } from '../lib/progress'
import { useProgress } from '../lib/useProgress'

// The frame around every page. <Outlet /> is where the current page appears.
export default function Layout() {
  return (
    <ProgressProvider>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <header className="border-b border-gray-200 bg-white">
          <nav className="mx-auto max-w-3xl px-4 py-3">
            <Link to="/" className="text-lg font-bold text-blue-700">
              A+ Study
            </Link>
          </nav>
        </header>
        <ServerStatusBanner />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Outlet />
        </main>
      </div>
    </ProgressProvider>
  )
}

// Warns when the backend can't be reached: lessons still work, but progress can't be saved.
function ServerStatusBanner() {
  const { status, error, retry } = useProgress()
  if (status !== 'error') return null

  return (
    <div role="alert" className="border-b border-amber-300 bg-amber-50">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-3 px-4 py-3 text-sm text-amber-900">
        <span className="flex-1">
          <strong>Progress unavailable.</strong> {error} Lessons still work, but quiz results won't be
          saved.
        </span>
        <button
          type="button"
          onClick={retry}
          className="rounded border border-amber-400 bg-white px-3 py-1 font-medium hover:bg-amber-100"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
