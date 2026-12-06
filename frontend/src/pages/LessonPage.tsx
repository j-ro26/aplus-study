import Markdown from 'react-markdown'
import { Link, useParams } from 'react-router'
import remarkGfm from 'remark-gfm'
import { getDomain, getLesson, getLessonsInDomain, lessonUrl } from '../lib/content'
import { getAdjacentLessons } from '../lib/navigation'
import NotFoundPage from './NotFoundPage'

export default function LessonPage() {
  const { exam: examId = '', domain: domainSlug = '', lesson: slug = '' } = useParams()
  const domain = getDomain(examId, domainSlug)
  const lesson = getLesson(examId, domainSlug, slug)
  if (!domain || !lesson) return <NotFoundPage />

  const { previous, next } = getAdjacentLessons(getLessonsInDomain(examId, domainSlug), lesson.id)

  return (
    <article>
      <p className="text-sm text-gray-500">
        <Link to={`/${examId}/${domainSlug}`} className="hover:underline">
          {domain.number} {domain.title}
        </Link>{' '}
        · Objective {lesson.objective}
      </p>
      <h1 className="mt-1 text-3xl font-bold">{lesson.title}</h1>

      {/* Turns the lesson's Markdown into HTML. remarkGfm adds support for tables. */}
      <div className="lesson-content mt-6">
        <Markdown remarkPlugins={[remarkGfm]}>{lesson.body}</Markdown>
      </div>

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
