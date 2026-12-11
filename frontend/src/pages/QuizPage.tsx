import { useState } from 'react'
import { Link, useParams } from 'react-router'
import ProgressBar from '../components/ProgressBar'
import QuestionCard from '../components/QuestionCard'
import { getDomain, getLesson, getLessonsInDomain, getQuiz, lessonUrl } from '../lib/content'
import { getAdjacentLessons } from '../lib/navigation'
import { shuffledIndexes } from '../lib/shuffle'
import { PASS_PERCENT, useProgress } from '../lib/useProgress'
import type { Lesson, Quiz } from '../types/content'
import type { AttemptResult } from '../types/progress'
import NotFoundPage from './NotFoundPage'

export default function QuizPage() {
  const { exam: examId = '', domain: domainSlug = '', lesson: slug = '' } = useParams()
  const lesson = getLesson(examId, domainSlug, slug)
  const quiz = lesson && getQuiz(lesson.id)
  if (!getDomain(examId, domainSlug) || !lesson || !quiz) return <NotFoundPage />

  // `key` makes React start a fresh quiz (empty answers) when moving to a different lesson's quiz
  return <QuizRunner key={lesson.id} lesson={lesson} quiz={quiz} />
}

function QuizRunner({ lesson, quiz }: { lesson: Lesson; quiz: Quiz }) {
  const { submitQuiz } = useProgress()

  // useState gives a component memory: a value plus a function to change it (which re-draws the page)
  const [index, setIndex] = useState(0) // which question we're on
  const [selected, setSelected] = useState<number | null>(null) // choice picked for this question
  const [checked, setChecked] = useState(false) // has this question been checked?
  const [answers, setAnswers] = useState<(number | null)[]>([]) // checked answers so far
  const [finished, setFinished] = useState(false) // all questions answered?
  const [submitting, setSubmitting] = useState(false) // waiting for the server to grade?
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [result, setResult] = useState<AttemptResult | null>(null) // the server's grade
  // A random choice order for each question, so the correct answer isn't always in the same spot
  const [orders, setOrders] = useState(() => shuffleAll(quiz))

  const questions = quiz.questions
  const question = questions[index]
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
      setResult(await submitQuiz(lesson.id, answers))
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : String(err))
    } finally {
      setSubmitting(false)
    }
  }

  function restart() {
    setIndex(0)
    setSelected(null)
    setChecked(false)
    setAnswers([])
    setFinished(false)
    setSubmitError(null)
    setResult(null)
    setOrders(shuffleAll(quiz)) // new order for the retry
  }

  const header = (
    <p className="text-sm text-gray-500">
      <Link to={lessonUrl(lesson)} className="hover:underline">
        {lesson.title}
      </Link>{' '}
      · Quiz
    </p>
  )

  if (finished) {
    return (
      <>
        {header}
        {result && <QuizResults lesson={lesson} result={result} onRetry={restart} />}
        {submitting && <p className="mt-6 text-gray-600">Grading your quiz…</p>}
        {submitError && (
          <div role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-5">
            <p className="font-semibold text-red-800">Couldn't save your result.</p>
            <p className="mt-1 text-gray-800">{submitError}</p>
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
        <p className="mb-1 text-sm text-gray-600">
          Question {index + 1} of {questions.length}
        </p>
        <ProgressBar value={index + 1} max={questions.length} label="Quiz progress" />
      </div>

      <div className="mt-6">
        <QuestionCard
          question={question}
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

function shuffleAll(quiz: Quiz): number[][] {
  return quiz.questions.map((q) => shuffledIndexes(q.choices.length))
}

function QuizResults({
  lesson,
  result,
  onRetry,
}: {
  lesson: Lesson
  result: AttemptResult
  onRetry: () => void
}) {
  const { next } = getAdjacentLessons(getLessonsInDomain(lesson.exam, lesson.domain), lesson.id)

  return (
    <div className="mt-6 rounded-lg border border-gray-200 bg-white p-6 text-center">
      <p className="text-5xl font-bold">{result.percent}%</p>
      <p className="mt-2 text-gray-600">
        {result.correct} of {result.total} correct
      </p>

      {result.passed ? (
        <p className="mt-4 text-lg font-semibold text-green-700">Passed! Lesson complete. ✓</p>
      ) : (
        <p className="mt-4 text-lg font-semibold text-red-700">
          Not quite — you need {PASS_PERCENT}% to pass. Review the lesson and try again.
        </p>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onRetry} className={secondaryButton}>
          Retry quiz
        </button>
        <Link to={lessonUrl(lesson)} className={secondaryButton}>
          Review lesson
        </Link>
        {result.passed && next && (
          <Link to={lessonUrl(next)} className={primaryButton}>
            Next lesson: {next.title} →
          </Link>
        )}
        {result.passed && !next && (
          <Link to={`/${lesson.exam}/${lesson.domain}`} className={primaryButton}>
            Back to domain →
          </Link>
        )}
      </div>
    </div>
  )
}

const primaryButton =
  'rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-gray-300'
const secondaryButton =
  'rounded-lg border border-gray-300 bg-white px-5 py-2.5 font-semibold text-gray-800 hover:border-blue-400'
