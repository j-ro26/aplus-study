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

  return (
    <>
      <p className="text-sm text-slate-400">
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
          <p className="mb-1 text-sm text-slate-400">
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
        <p className="mt-6 text-slate-400">No lessons here yet — coming soon.</p>
      ) : (
        <ol className="mt-6 space-y-2">
          {lessons.map((lesson, i) => (
            <li key={lesson.id}>
              <Link
                to={lessonUrl(lesson)}
                className="flex items-center gap-4 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 hover:border-sky-500"
              >
                {progress[lesson.id]?.passed ? (
                  <span className="font-bold text-emerald-400" title="Completed">
                    ✓<span className="sr-only"> Completed:</span>
                  </span>
                ) : (
                  <span className="text-slate-500">{i + 1}</span>
                )}
                <span className="flex-1">{lesson.title}</span>
                <span className="text-sm text-slate-400">Objective {lesson.objective}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}

      {review && (
        <section className="mt-8 rounded-lg border-2 border-sky-800 bg-sky-950/40 p-5">
          <h2 className="text-xl font-bold">Take Domain Review</h2>
          <Link
            to={reviewUrl(review)}
            className="mt-4 inline-block rounded-lg bg-sky-400 px-5 py-2.5 font-semibold text-slate-950 hover:bg-sky-300"
          >
            {review.title}
          </Link>
        </section>
      )}
    </>
  )
}
