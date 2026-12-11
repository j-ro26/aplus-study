import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-slate-400">
        That page doesn't exist.{' '}
        <Link to="/" className="text-sky-400 hover:underline">
          Go home
        </Link>
      </p>
    </>
  )
}
