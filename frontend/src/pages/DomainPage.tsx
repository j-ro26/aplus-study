import { Link, useParams } from 'react-router'
import ProgressBar from '../components/ProgressBar'
import {
  getDomain,
  getDomainReview,
  getExam,
  getLessonsInDomain,
  lessonUrl,
  reviewUrl,
} from '../lib/content'
import { countCompleted } from '../lib/curriculumProgress'
import { useProgress } from '../lib/useProgress'
import NotFoundPage from './NotFoundPage'

export default function DomainPage() {
  // Reads the pieces of the URL, e.g. /core1/2-networking → { exam: "core1", domain: "2-networking" }
  const { exam: examId = '', domain: domainSlug = '' } = useParams()
  const { lessons: progress } = useProgress()
  const exam = getExam(examId)
  const domain = getDomain(examId, domainSlug)
  if (!exam || !domain) return <NotFoundPage />

  const lessons = getLessonsInDomain(examId, domainSlug)
  const review = getDomainReview(examId, domainSlug)
  const reviewProgress = review && progress[review.id]

  return (
    <>
      <p className="text-sm text-gray-500">
        <Link to="/" className="hover:underline">
          Home
        </Link>{' '}
        / {exam.title}
      </p>
      <h1 className="mt-1 text-3xl font-bold">
        {domain.number} {domain.title}
      </h1>
      {lessons.length > 0 && (
        <div className="mt-3">
          <p className="mb-1 text-sm text-gray-600">
            {countCompleted(lessons, progress)} / {lessons.length} lessons done
          </p>
          <ProgressBar
            value={countCompleted(lessons, progress)}
            max={lessons.length}
            label={`${domain.title} progress`}
          />
        </div>
      )}

      {lessons.length === 0 ? (
        <p className="mt-6 text-gray-600">No lessons here yet — coming soon.</p>
      ) : (
        <ol className="mt-6 space-y-2">
          {lessons.map((lesson, i) => (
            <li key={lesson.id}>
              <Link
                to={lessonUrl(lesson)}
                className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white px-4 py-3 hover:border-blue-400"
              >
                {progress[lesson.id]?.passed ? (
                  <span className="font-bold text-green-600" title="Completed">
                    ✓<span className="sr-only"> Completed:</span>
                  </span>
                ) : (
                  <span className="text-gray-400">{i + 1}</span>
                )}
                <span className="flex-1">{lesson.title}</span>
                <span className="text-sm text-gray-500">Objective {lesson.objective}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}

      {review && (
        <section className="mt-8 rounded-lg border-2 border-blue-200 bg-blue-50 p-5">
          <h2 className="text-xl font-bold">{review.title}</h2>
          <p className="mt-1 text-gray-700">
            Ready to move on? This {review.questions.length + review.fromLessons}-question quiz
            covers the whole domain: {review.questions.length} new questions plus{' '}
            {review.fromLessons} random ones from the lessons. A different mix every attempt.
          </p>
          {reviewProgress && (
            <p className="mt-2 text-sm font-semibold">
              {reviewProgress.passed ? (
                <span className="text-green-700">✓ Passed — best score {reviewProgress.bestPercent}%</span>
              ) : (
                <span className="text-gray-700">Best score so far: {reviewProgress.bestPercent}%</span>
              )}
            </p>
          )}
          <Link
            to={reviewUrl(review)}
            className="mt-4 inline-block rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800"
          >
            {reviewProgress ? 'Take the domain review again' : 'Take the domain review'}
          </Link>
        </section>
      )}
    </>
  )
}
