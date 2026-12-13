import { Link } from 'react-router'
import ProgressBar from '../components/ProgressBar'
import { getExams, getLessonsInDomain, lessonUrl } from '../lib/content'
import { countCompleted, findNextLesson } from '../lib/curriculumProgress'
import { practiceExamUrl } from '../lib/quizIds'
import { useProgress } from '../lib/useProgress'

export default function HomePage() {
  const { lessons: progress, status } = useProgress()
  const nextLesson = findNextLesson(progress)
  const hasStarted = Object.keys(progress).length > 0

  return (
    <>
      <h1 className="text-3xl font-bold">CompTIA A+ Study</h1>
      <p className="mt-2 text-slate-400">
        Work through each domain one lesson at a time. Pass a lesson's quiz to complete it.
      </p>

      {status === 'ready' && nextLesson && (
        <Link
          to={lessonUrl(nextLesson)}
          className="mt-6 block rounded-lg border border-sky-700 bg-sky-950/40 px-5 py-4 hover:border-sky-400"
        >
          <span className="text-sm font-medium text-sky-300">
            {hasStarted ? 'Continue where you left off' : 'Start learning'}
          </span>
          <span className="mt-1 block text-lg font-semibold">{nextLesson.title} →</span>
        </Link>
      )}

      {getExams().map((exam) => {
        const examLessons = exam.domains.flatMap((d) => getLessonsInDomain(exam.id, d.slug))
        const examDone = countCompleted(examLessons, progress)

        return (
          <section key={exam.id} className="mt-10">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-semibold">
                {exam.title} <span className="font-normal text-slate-400">({exam.code})</span>
              </h2>
              <span className="shrink-0 text-sm text-slate-400">
                {examDone} / {examLessons.length} lessons
              </span>
            </div>
            <div className="mt-2">
              <ProgressBar value={examDone} max={examLessons.length} label={`${exam.title} progress`} />
            </div>

            <ul className="mt-4 space-y-2">
              {exam.domains.map((domain) => {
                const lessons = getLessonsInDomain(exam.id, domain.slug)
                const done = countCompleted(lessons, progress)
                return (
                  <li key={domain.slug}>
                    <Link
                      to={`/${exam.id}/${domain.slug}`}
                      className="block rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 hover:border-sky-500"
                    >
                      {/* Phones: the counts go under the title. sm and up: side by side. */}
                      <span className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <span>
                          <span className="text-slate-400">{domain.number}</span> {domain.title}
                        </span>
                        <span className="shrink-0 text-sm text-slate-400">
                          {lessons.length === 0
                            ? 'Coming soon'
                            : `${done} / ${lessons.length} done`}{' '}
                          · {domain.weight}% of exam
                        </span>
                      </span>
                      {lessons.length > 0 && (
                        <span className="mt-2 block">
                          <ProgressBar value={done} max={lessons.length} label={`${domain.title} progress`} />
                        </span>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>

            <Link
              to={practiceExamUrl(exam.id)}
              className="mt-3 flex items-center justify-between gap-4 rounded-lg border border-emerald-800 bg-emerald-950/30 px-4 py-3 hover:border-emerald-500"
            >
              <span className="font-semibold">{exam.title} practice exam</span>
              <span className="shrink-0 text-sm text-slate-400">Timed, all domains →</span>
            </Link>
          </section>
        )
      })}
    </>
  )
}
