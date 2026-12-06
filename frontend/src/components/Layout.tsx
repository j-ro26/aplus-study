import { Link, Outlet } from 'react-router'

// The frame around every page. <Outlet /> is where the current page appears.
export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <nav className="mx-auto max-w-3xl px-4 py-3">
          <Link to="/" className="text-lg font-bold text-blue-700">
            A+ Study
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
