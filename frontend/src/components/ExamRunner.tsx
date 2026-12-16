import { type ReactNode, useEffect, useEffectEvent, useState } from 'react'
import { Link, useBlocker } from 'react-router'
import { formatTime } from '../lib/formatTime'
import type { AnsweredQuestion } from '../lib/lessonBreakdown'
import { shuffledIndexes } from '../lib/shuffle'
import { useProgress } from '../lib/useProgress'
import type { AskedQuestion } from '../types/content'
import type { AttemptResult } from '../types/progress'
import { primaryButton, secondaryButton } from './buttonStyles'
import QuestionCard from './QuestionCard'
import WaitingMessage from './WaitingMessage'

type Props = {
  quizId: string // e.g. "core1-practice-full"
  header: ReactNode
  pickQuestions: () => AskedQuestion[] // called at the start and again for "Take another exam"
  minutes: number // time limit
  renderOutcome: (result: AttemptResult, answered: AnsweredQuestion[]) => ReactNode
}

// Runs a timed exam, like the real test: no feedback until the end, move freely between questions,
// flag questions to come back to, and the exam is submitted automatically when time runs out.
// (Lesson quizzes use QuizRunner instead, which checks each answer straight away.)
export default function ExamRunner({ quizId, header, pickQuestions, minutes, renderOutcome }: Props) {
  const { submitQuiz } = useProgress()

  const [questions, setQuestions] = useState(pickQuestions)
  const [orders, setOrders] = useState(() => shuffleChoices(questions))
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [flagged, setFlagged] = useState<boolean[]>(() => questions.map(() => false))
  const [index, setIndex] = useState(0)
  // The clock: the time the exam ends, and the current time (updated every second)
  const [deadline, setDeadline] = useState(() => Date.now() + minutes * 60_000)
  const [now, setNow] = useState(() => Date.now())
  const [confirming, setConfirming] = useState(false) // showing "Submit your exam?"
  const [finished, setFinished] = useState(false) // submitted (or time ran out)
  const [timedOut, setTimedOut] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [result, setResult] = useState<AttemptResult | null>(null)

  const secondsLeft = Math.max(0, (deadline - now) / 1000)
  const answeredCount = answers.filter((a) => a !== null).length
  const flaggedCount = flagged.filter(Boolean).length
  const current = questions[index]

  // Time's up: submit whatever has been answered. Unanswered questions count as wrong.
  // useEffectEvent makes a function the clock below can call that always sees the latest answers,
  // without restarting the clock every time an answer changes.
  const onTimeUp = useEffectEvent(() => {
    setTimedOut(true)
    finish()
  })

  // Tick the clock once a second while the exam is running. The cleanup function (the one we
  // return) stops the ticking when the exam ends or the page closes.
  useEffect(() => {
    if (finished) return
    const timer = setInterval(() => {
      const time = Date.now()
      setNow(time)
      if (time >= deadline) {
        clearInterval(timer) // stop at once, so a late extra tick can't submit the exam twice
        onTimeUp()
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [finished, deadline])

  // Closing or reloading the tab mid-exam: ask the browser to show its "Leave site?" warning.
  useEffect(() => {
    if (finished) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [finished])

  // Clicking a link inside the app mid-exam: hold the navigation and ask first (see the dialog below).
  const blocker = useBlocker(!finished)

  function choose(choice: number) {
    setAnswers(answers.map((a, i) => (i === index ? choice : a)))
  }

  function toggleFlag() {
    setFlagged(flagged.map((f, i) => (i === index ? !f : f)))
  }

  function finish() {
    setConfirming(false)
    setFinished(true)
    void submit()
  }

  async function submit() {
    setSubmitting(true)
    setSubmitError(null)
    try {
      setResult(await submitQuiz(quizId, questions.map((q) => q.ref), answers))
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : String(err))
    } finally {
      setSubmitting(false)
    }
  }

  function restart() {
    const fresh = pickQuestions()
    setQuestions(fresh)
    setOrders(shuffleChoices(fresh))
    setAnswers(fresh.map(() => null))
    setFlagged(fresh.map(() => false))
    setIndex(0)
    setDeadline(Date.now() + minutes * 60_000)
    setNow(Date.now())
    setFinished(false)
    setTimedOut(false)
    setSubmitError(null)
    setResult(null)
  }

  if (finished) {
    return (
      <>
        {header}
        {timedOut && (
          <p role="status" className="mt-6 rounded-lg border border-amber-700 bg-amber-950/40 p-4 text-amber-200">
            Time's up! Your exam was submitted automatically. Unanswered questions count as wrong.
          </p>
        )}
        {result && (
          <div className="mt-6 rounded-lg border border-slate-800 bg-slate-900 p-6 text-center">
            <p className="text-5xl font-bold">{result.percent}%</p>
            <p className="mt-2 text-slate-400">
              {result.correct} of {result.total} correct
            </p>
            {renderOutcome(
              result,
              questions.map((q, i) => ({ ...q, chosen: answers[i] })),
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={restart} className={secondaryButton}>
                Take another exam
              </button>
              <Link to={`/history/${result.attemptId}`} className={secondaryButton}>
                Review answers / save as PDF
              </Link>
            </div>
          </div>
        )}
        {submitting && <WaitingMessage text="Grading your exam…" />}
        {submitError && (
          <div role="alert" className="mt-6 rounded-lg border border-rose-800 bg-rose-950/40 p-5">
            <p className="font-semibold text-rose-300">Couldn't save your result.</p>
            <p className="mt-1 text-slate-200">{submitError}</p>
            <button type="button" onClick={() => void submit()} className={`mt-4 ${primaryButton}`}>
              Try again
            </button>
          </div>
        )}
      </>
    )
  }

  return (
    <>
      {header}

      {/* The status bar: question number, answered count, and the clock */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 text-sm">
        <span>
          Question {index + 1} of {questions.length}
        </span>
        <span className="text-slate-400">
          Answered {answeredCount} of {questions.length}
        </span>
        <span
          role="timer"
          aria-label="Time left"
          className={`font-mono text-base font-semibold ${secondsLeft <= 300 ? 'text-rose-400' : 'text-slate-50'}`}
        >
          ⏱ {formatTime(secondsLeft)}
        </span>
      </div>

      <div className="mt-6">
        <QuestionCard
          key={current.ref}
          question={current.question}
          order={orders[index]}
          selected={answers[index]}
          checked={false} // no feedback during an exam
          onSelect={choose}
        />
      </div>

      {/* Three equal columns, so the buttons always fit on one row, even on a phone.
          `compact` trims the side padding on small screens. */}
      <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => setIndex(index - 1)}
          disabled={index === 0}
          aria-label="Previous question"
          className={`${secondaryButton} ${compact} disabled:cursor-not-allowed disabled:opacity-40`}
        >
          {/* "Back" on phones, "Previous" on wider screens */}
          ← <span className="sm:hidden">Back</span>
          <span className="hidden sm:inline">Previous</span>
        </button>
        <button
          type="button"
          onClick={toggleFlag}
          aria-pressed={flagged[index]} // tells screen readers whether it's switched on
          aria-label="Flag for review" // the full name for screen readers; the screen shows a short one
          className={`${secondaryButton} ${compact} ${flagged[index] ? 'border-amber-500 text-amber-300' : ''}`}
        >
          {flagged[index] ? '⚑ Flagged' : '⚐ Flag'}
        </button>
        {index < questions.length - 1 ? (
          <button type="button" onClick={() => setIndex(index + 1)} className={`${primaryButton} ${compact}`}>
            Next →
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            aria-label="Finish exam"
            className={`${primaryButton} ${compact}`}
          >
            Finish
          </button>
        )}
      </div>

      {confirming && (
        <div role="alertdialog" aria-label="Submit your exam?" className="mt-6 rounded-lg border border-sky-700 bg-sky-950/40 p-5">
          <p className="font-semibold">Submit your exam?</p>
          <p className="mt-1 text-slate-300">
            You've answered {answeredCount} of {questions.length} questions.
            {answeredCount < questions.length &&
              ` ${questions.length - answeredCount} unanswered will count as wrong.`}
            {flaggedCount > 0 && ` ${flaggedCount} flagged for review.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={finish} className={primaryButton}>
              Submit exam
            </button>
            <button type="button" onClick={() => setConfirming(false)} className={secondaryButton}>
              Keep working
            </button>
          </div>
        </div>
      )}

      {/* Jump to any question. Answered ones are filled in; flagged ones have a ⚑. */}
      <nav aria-label="Questions" className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-400">All questions</h2>
          {!confirming && (
            <button type="button" onClick={() => setConfirming(true)} className="text-sm text-sky-400 hover:underline">
              Finish exam early
            </button>
          )}
        </div>
        <ol className="mt-2 grid grid-cols-8 gap-1.5 sm:grid-cols-10">
          {questions.map((q, i) => (
            <li key={q.ref}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-current={i === index ? 'step' : undefined}
                aria-label={`Question ${i + 1}${answers[i] !== null ? ', answered' : ''}${flagged[i] ? ', flagged' : ''}`}
                className={navButtonClasses(i === index, answers[i] !== null, flagged[i])}
              >
                {i + 1}
                {flagged[i] && <span aria-hidden="true">⚑</span>}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {blocker.state === 'blocked' && (
        // "fixed" keeps it at the top of the screen, wherever the page is scrolled
        <div
          role="alertdialog"
          aria-label="Leave the exam?"
          className="fixed inset-x-4 top-4 z-10 mx-auto max-w-md rounded-lg border border-rose-800 bg-slate-950 p-5 shadow-xl"
        >
          <p className="font-semibold text-rose-300">Leave the exam?</p>
          <p className="mt-1 text-slate-200">Your answers won't be saved, and the exam won't count.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => blocker.reset()} className={primaryButton}>
              Stay in the exam
            </button>
            <button type="button" onClick={() => blocker.proceed()} className={secondaryButton}>
              Leave
            </button>
          </div>
        </div>
      )}
    </>
  )
}

// Less side padding on phones, so three buttons fit side by side
const compact = 'px-2 text-sm sm:px-5 sm:text-base'

function shuffleChoices(questions: AskedQuestion[]): number[][] {
  return questions.map((q) => shuffledIndexes(q.question.choices.length))
}

function navButtonClasses(isCurrent: boolean, isAnswered: boolean, isFlagged: boolean): string {
  const base = 'flex h-9 w-full items-center justify-center gap-0.5 rounded-md border text-xs font-semibold'
  const fill = isAnswered ? 'border-sky-700 bg-sky-900/60 text-sky-100' : 'border-slate-700 bg-slate-900 text-slate-300'
  const ring = isCurrent ? 'ring-2 ring-sky-400' : ''
  const flag = isFlagged ? 'text-amber-300' : ''
  return `${base} ${fill} ${ring} ${flag} hover:border-sky-500`
}
