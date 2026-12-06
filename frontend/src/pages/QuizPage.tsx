import { useState } from 'react'
import { Link, useParams } from 'react-router'
import QuestionCard from '../components/QuestionCard'
import { getDomain, getLesson, getLessonsInDomain, getQuiz, lessonUrl } from '../lib/content'
import { getAdjacentLessons } from '../lib/navigation'
import { saveQuizResult } from '../lib/progressStore'
import { PASS_MARK, type QuizResult, scoreQuiz } from '../lib/scoring'
import type { Lesson, Quiz } from '../types/content'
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
  // useState gives a component memory: a value plus a function to change it (which re-draws the page)
  const [index, setIndex] = useState(0) // which question we're on
  const [selected, setSelected] = useState<number | null>(null) // choice picked for this question
  const [checked, setChecked] = useState(false) // has this question been checked?
  const [answers, setAnswers] = useState<(number | null)[]>([]) // checked answers so far
  const [result, setResult] = useState<QuizResult | null>(null) // set when the quiz is finished

  const questions = quiz.questions
  const question = questions[index]
  const isLastQuestion = index === questions.length - 1

  function checkAnswer() {
    setChecked(true)
    setAnswers([...answers, selected])
  }

  function goToNext() {
    if (isLastQuestion) {
      const finalResult = scoreQuiz(questions, answers)
      saveQuizResult(lesson.id, finalResult.percent, finalResult.passed)
      setResult(finalResult)
    } else {
      setIndex(index + 1)
      setSelected(null)
      setChecked(false)
    }
  }

  function restart() {
    setIndex(0)
    setSelected(null)
    setChecked(false)
    setAnswers([])
    setResult(null)
  }

  const header = (
    <p className="text-sm text-gray-500">
      <Link to={lessonUrl(lesson)} className="hover:underline">
        {lesson.title}
      </Link>{' '}
      · Quiz
    </p>
  )

  if (result) {
    return (
      <>
        {header}
        <QuizResults lesson={lesson} result={result} onRetry={restart} />
      </>
    )
  }

  return (
    <>
      {header}
      <ProgressBar current={index + 1} total={questions.length} />

      <div className="mt-6">
        <QuestionCard
          question={question}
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
          <button type="button" onClick={checkAnswer} disabled={selected === null} className={primaryButton}>
            Check answer
          </button>
        )}
      </div>
    </>
  )
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="mt-3">
      <p className="text-sm text-gray-600">
        Question {current} of {total}
      </p>
      <div className="mt-1 h-2 rounded-full bg-gray-200">
        <div
          className="h-2 rounded-full bg-blue-600 transition-all"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
    </div>
  )
}

function QuizResults({ lesson, result, onRetry }: { lesson: Lesson; result: QuizResult; onRetry: () => void }) {
  const { next } = getAdjacentLessons(getLessonsInDomain(lesson.exam, lesson.domain), lesson.id)
  const passPercent = Math.round(PASS_MARK * 100)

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
          Not quite — you need {passPercent}% to pass. Review the lesson and try again.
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
