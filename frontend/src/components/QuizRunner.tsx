import { type ReactNode, useState } from 'react'
import { Link } from 'react-router'
import { shuffledIndexes } from '../lib/shuffle'
import { useProgress } from '../lib/useProgress'
import type { AnsweredQuestion } from '../lib/lessonBreakdown'
import type { AskedQuestion } from '../types/content'
import type { AttemptResult } from '../types/progress'
import { primaryButton, secondaryButton } from './buttonStyles'
import ProgressBar from './ProgressBar'
import QuestionCard from './QuestionCard'
import WaitingMessage from './WaitingMessage'

type Props = {
  quizId: string // a lesson id or a domain review id
  header: ReactNode // shown above the quiz (e.g. a link back to the lesson)
  // Chooses the questions. Called at the start and again on every retry, so a domain review
  // gets a fresh mix of questions each attempt.
  pickQuestions: () => AskedQuestion[]
  // What to show after grading (pass/fail message, links), below the score.
  // `answered` lists each question with the learner's answer, e.g. for a per-lesson breakdown.
  renderOutcome: (result: AttemptResult, answered: AnsweredQuestion[]) => ReactNode
  canRetry?: boolean // show "Retry quiz" at the end (default yes)
}

// Runs any quiz: one question at a time, check answer, explanation, then the server grades it.
export default function QuizRunner({
  quizId,
  header,
  pickQuestions,
  renderOutcome,
  canRetry = true,
}: Props) {
  const { submitQuiz } = useProgress()

  // useState gives a component memory: a value plus a function to change it (which re-draws the page)
  const [questions, setQuestions] = useState(pickQuestions) // which questions, in which order
  const [index, setIndex] = useState(0) // which question we're on
  const [selected, setSelected] = useState<number | null>(null) // choice picked for this question
  const [checked, setChecked] = useState(false) // has this question been checked?
  const [answers, setAnswers] = useState<(number | null)[]>([]) // checked answers so far
  const [finished, setFinished] = useState(false) // all questions answered?
  const [submitting, setSubmitting] = useState(false) // waiting for the server to grade?
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [result, setResult] = useState<AttemptResult | null>(null) // the server's grade
  // A random choice order for each question, so the correct answer isn't always in the same spot
  const [orders, setOrders] = useState(() => shuffleChoices(questions))

  const current = questions[index]
  const isLastQuestion = index === questions.length - 1

  function checkAnswer() {
    setChecked(true)
    setAnswers([...answers, selected])
  }

  function goToNext() {
    if (isLastQuestion) {
      setFinished(true)
      void submit()
    } else {
      setIndex(index + 1)
      setSelected(null)
      setChecked(false)
    }
  }

  // Sends the answers to the server, which grades them and saves the attempt.
  async function submit() {
    setSubmitting(true)
    setSubmitError(null)
    try {
      const refs = questions.map((q) => q.ref)
      setResult(await submitQuiz(quizId, refs, answers))
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : String(err))
    } finally {
      setSubmitting(false)
    }
  }

  function restart() {
    const fresh = pickQuestions()
    setQuestions(fresh)
    setOrders(shuffleChoices(fresh)) // new order for the retry
    setIndex(0)
    setSelected(null)
    setChecked(false)
    setAnswers([])
    setFinished(false)
    setSubmitError(null)
    setResult(null)
  }

  if (finished) {
    return (
      <>
        {header}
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
              {canRetry && (
                <button type="button" onClick={restart} className={secondaryButton}>
                  Retry quiz
                </button>
              )}
              <Link to={`/history/${result.attemptId}`} className={secondaryButton}>
                Review answers / save as PDF
              </Link>
            </div>
          </div>
        )}
        {submitting && <WaitingMessage text="Grading your quiz…" />}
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
      <div className="mt-3">
        <p className="mb-1 text-sm text-slate-400">
          Question {index + 1} of {questions.length}
        </p>
        <ProgressBar value={index + 1} max={questions.length} label="Quiz progress" />
      </div>

      <div className="mt-6">
        <QuestionCard
          // key: React treats each question as a new card, so nothing carries over between them
          key={current.ref}
          question={current.question}
          order={orders[index]}
          selected={selected}
          checked={checked}
          onSelect={setSelected}
        />
      </div>

      <div className="mt-6 flex justify-end">
        {checked ? (
          <button type="button" onClick={goToNext} className={primaryButton}>
            {isLastQuestion ? 'See results' : 'Next question →'}
          </button>
        ) : (
          <button
            type="button"
            onClick={checkAnswer}
            disabled={selected === null}
            className={primaryButton}
          >
            Check answer
          </button>
        )}
      </div>
    </>
  )
}

function shuffleChoices(questions: AskedQuestion[]): number[][] {
  return questions.map((q) => shuffledIndexes(q.question.choices.length))
}
