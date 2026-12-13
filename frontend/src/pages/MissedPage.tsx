import { useState } from 'react'
import { Link } from 'react-router'
import { primaryButton, secondaryButton } from '../components/buttonStyles'
import QuizRunner from '../components/QuizRunner'
import { countMissedByExam, pickMissedQuestions } from '../lib/missedQuestions'
import { MISSED_REVIEW_ID, MISSED_REVIEW_SIZE } from '../lib/quizIds'
import { useMissedQuestions } from '../lib/useAttempts'

// Practice the questions you got wrong. A question leaves the list once you answer it right.
export default function MissedPage() {
  // `round` goes up after each practice round, which makes the list load again from the server
  const [round, setRound] = useState(0)
  // Which exam's questions are being practiced right now: an exam id, "all", or null (not practicing)
  const [practicing, setPracticing] = useState<string | null>(null)
  const missed = useMissedQuestions(round)

  const header = (
    <>
      <p className="text-sm text-slate-400">
        <Link to="/" className="hover:underline">
          Home
        </Link>
      </p>
      <h1 className="mt-1 text-3xl font-bold">Missed questions</h1>
    </>
  )

  if (practicing !== null && missed.status === 'ready') {
    const examId = practicing === 'all' ? null : practicing
    return (
      <QuizRunner
        key={`${round}:${practicing}`}
        quizId={MISSED_REVIEW_ID}
        header={header}
        pickQuestions={() => pickMissedQuestions(missed.data, examId)}
        canRetry={false}
        renderOutcome={() => (
          <>
            <p className="mt-4 text-slate-300">
              Questions you got right are off your list now. The ones you missed stay on it.
            </p>
            <button
              type="button"
              onClick={() => {
                setPracticing(null)
                setRound(round + 1) // load the updated list
              }}
              className={`mt-6 ${primaryButton}`}
            >
              Back to my missed questions
            </button>
          </>
        )}
      />
    )
  }

  return (
    <>
      {header}
      <p className="mt-2 text-slate-400">
        Every question you answer wrong, in any quiz or exam, is saved here. Answer it right later and
        it comes off the list.
      </p>

      {missed.status === 'loading' && <p className="mt-6 text-slate-400">Loading…</p>}
      {missed.status === 'error' && (
        <p role="alert" className="mt-6 text-rose-300">
          Couldn't load your missed questions: {missed.error}
        </p>
      )}
      {missed.status === 'ready' && missed.data.length === 0 && (
        <p className="mt-6 rounded-lg border border-emerald-800 bg-emerald-950/30 p-5 text-emerald-200">
          Nothing to review right now. ✓ Questions you miss will show up here.
        </p>
      )}
      {missed.status === 'ready' && missed.data.length > 0 && (
        <>
          <p className="mt-6 text-lg">
            You have <strong>{missed.data.length}</strong> missed{' '}
            {missed.data.length === 1 ? 'question' : 'questions'}. Each round asks up to{' '}
            {MISSED_REVIEW_SIZE}, in random order.
          </p>
          <ul className="mt-4 space-y-2">
            {countMissedByExam(missed.data).map(({ examId, title, count }) => (
              <li
                key={examId}
                className="flex items-center justify-between gap-4 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3"
              >
                <span>
                  <span className="font-semibold">{title}</span>{' '}
                  <span className="text-slate-400">· {count} missed</span>
                </span>
                <button type="button" onClick={() => setPracticing(examId)} className={secondaryButton}>
                  Practice {title}
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setPracticing('all')} className={`mt-4 ${primaryButton}`}>
            Practice all
          </button>
        </>
      )}
    </>
  )
}
