import { Link } from 'react-router'
import { describeQuiz } from '../lib/content'
import { formatDate } from '../lib/formatDate'
import { useAttemptList } from '../lib/useAttempts'

// Every quiz this learner has finished, newest first. Each one opens to show the answers.
export default function HistoryPage() {
  const attempts = useAttemptList()

  return (
    <>
      <h1 className="text-3xl font-bold">Quiz history</h1>
      <p className="mt-2 text-slate-400">
        Every quiz you finish is saved here. Open one to review your answers or save it as a PDF.
      </p>

      {attempts.status === 'loading' && <p className="mt-6 text-slate-400">Loading…</p>}
      {attempts.status === 'error' && (
        <p role="alert" className="mt-6 text-rose-400">
          Couldn't load your history. {attempts.error}
        </p>
      )}
      {attempts.status === 'ready' && attempts.data.length === 0 && (
        <p className="mt-6 text-slate-400">No quizzes yet — finish a quiz and it will show up here.</p>
      )}
      {attempts.status === 'ready' && attempts.data.length > 0 && (
        <ul className="mt-6 space-y-2">
          {attempts.data.map((attempt) => (
            <li key={attempt.id}>
              <Link
                to={`/history/${attempt.id}`}
                className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 hover:border-sky-500"
              >
                <span className="flex-1 font-medium">{describeQuiz(attempt.quizId).title}</span>
                <span className="text-sm text-slate-400">{formatDate(attempt.createdAt)}</span>
                <span
                  className={`w-28 text-right font-semibold ${attempt.passed ? 'text-emerald-400' : 'text-rose-400'}`}
                >
                  {attempt.percent}% {attempt.passed ? 'passed' : 'not passed'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
