import Markdown from 'react-markdown'
import { Link, useParams } from 'react-router'
import remarkGfm from 'remark-gfm'
import { getDomain, getLesson, getLessonsInDomain, getQuiz, lessonUrl, quizUrl } from '../lib/content'
import { getAdjacentLessons } from '../lib/navigation'
import { PASS_PERCENT, useProgress } from '../lib/useProgress'
import NotFoundPage from './NotFoundPage'

export default function LessonPage() {
  const { exam: examId = '', domain: domainSlug = '', lesson: slug = '' } = useParams()
  const { lessons: allProgress } = useProgress()
  const domain = getDomain(examId, domainSlug)
  const lesson = getLesson(examId, domainSlug, slug)
  if (!domain || !lesson) return <NotFoundPage />

  const { previous, next } = getAdjacentLessons(getLessonsInDomain(examId, domainSlug), lesson.id)
  const quiz = getQuiz(lesson.id)
  const progress = allProgress[lesson.id]

  return (
    <article>
      <p className="text-sm text-gray-500">
        <Link to={`/${examId}/${domainSlug}`} className="hover:underline">
          {domain.number} {domain.title}
        </Link>{' '}
        · Objective {lesson.objective}
      </p>
      <h1 className="mt-1 text-3xl font-bold">{lesson.title}</h1>
      {progress?.passed && (
        <p className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
          ✓ Completed · best score {progress.bestPercent}%
        </p>
      )}

      {/* Turns the lesson's Markdown into HTML. remarkGfm adds support for tables. */}
      <div className="lesson-content mt-6">
        <Markdown remarkPlugins={[remarkGfm]}>{lesson.body}</Markdown>
      </div>

      {quiz && (
        <section className="mt-10 rounded-lg border border-blue-200 bg-blue-50 p-5">
          <h2 className="text-lg font-semibold">Check your understanding</h2>
          <p className="mt-1 text-gray-700">
            {quiz.questions.length} questions · score {PASS_PERCENT}% or higher to complete this lesson.
          </p>
          <Link
            to={quizUrl(lesson)}
            className="mt-4 inline-block rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800"
          >
            {progress ? 'Retake the quiz' : 'Take the quiz'} →
          </Link>
        </section>
      )}

      <nav className="mt-10 flex justify-between gap-4 border-t border-gray-200 pt-6">
        {previous ? (
          <Link to={lessonUrl(previous)} className="text-blue-700 hover:underline">
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={lessonUrl(next)} className="text-right text-blue-700 hover:underline">
            {next.title} →
          </Link>
        ) : (
          <Link to={`/${examId}/${domainSlug}`} className="text-right text-blue-700 hover:underline">
            Back to {domain.title} →
          </Link>
        )}
      </nav>
    </article>
  )
}
