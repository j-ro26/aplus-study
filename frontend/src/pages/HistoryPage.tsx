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
      <p className="mt-2 text-gray-600">
        Every quiz you finish is saved here. Open one to review your answers or save it as a PDF.
      </p>

      {attempts.status === 'loading' && <p className="mt-6 text-gray-600">Loading…</p>}
      {attempts.status === 'error' && (
        <p role="alert" className="mt-6 text-red-700">
          Couldn't load your history. {attempts.error}
        </p>
      )}
      {attempts.status === 'ready' && attempts.data.length === 0 && (
        <p className="mt-6 text-gray-600">No quizzes yet — finish a quiz and it will show up here.</p>
      )}
      {attempts.status === 'ready' && attempts.data.length > 0 && (
        <ul className="mt-6 space-y-2">
          {attempts.data.map((attempt) => (
            <li key={attempt.id}>
              <Link
                to={`/history/${attempt.id}`}
                className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-gray-200 bg-white px-4 py-3 hover:border-blue-400"
              >
                <span className="flex-1 font-medium">{describeQuiz(attempt.quizId).title}</span>
                <span className="text-sm text-gray-500">{formatDate(attempt.createdAt)}</span>
                <span
                  className={`w-28 text-right font-semibold ${attempt.passed ? 'text-green-700' : 'text-red-700'}`}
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
