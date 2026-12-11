import { Link, useParams } from 'react-router'
import { primaryButton, secondaryButton } from '../components/buttonStyles'
import QuizRunner from '../components/QuizRunner'
import { getDomain, getLesson, getLessonsInDomain, getQuiz, lessonUrl } from '../lib/content'
import { getAdjacentLessons } from '../lib/navigation'
import { lessonQuestions } from '../lib/quizQuestions'
import { PASS_PERCENT } from '../lib/useProgress'
import type { Lesson } from '../types/content'
import type { AttemptResult } from '../types/progress'
import NotFoundPage from './NotFoundPage'

// The quiz at the end of one lesson.
export default function QuizPage() {
  const { exam: examId = '', domain: domainSlug = '', lesson: slug = '' } = useParams()
  const lesson = getLesson(examId, domainSlug, slug)
  const quiz = lesson && getQuiz(lesson.id)
  if (!getDomain(examId, domainSlug) || !lesson || !quiz) return <NotFoundPage />

  return (
    <QuizRunner
      // `key` makes React start a fresh quiz (empty answers) when moving to a different lesson's quiz
      key={lesson.id}
      quizId={lesson.id}
      header={
        <p className="text-sm text-slate-400">
          <Link to={lessonUrl(lesson)} className="hover:underline">
            {lesson.title}
          </Link>{' '}
          · Quiz
        </p>
      }
      pickQuestions={() => lessonQuestions(quiz)}
      renderOutcome={(result) => <LessonOutcome lesson={lesson} result={result} />}
    />
  )
}

function LessonOutcome({ lesson, result }: { lesson: Lesson; result: AttemptResult }) {
  const { next } = getAdjacentLessons(getLessonsInDomain(lesson.exam, lesson.domain), lesson.id)

  return (
    <>
      {result.passed ? (
        <p className="mt-4 text-lg font-semibold text-emerald-400">Passed! Lesson complete. ✓</p>
      ) : (
        <p className="mt-4 text-lg font-semibold text-rose-400">
          Not quite — you need {PASS_PERCENT}% to pass. Review the lesson and try again.
        </p>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-3">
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
    </>
  )
}
