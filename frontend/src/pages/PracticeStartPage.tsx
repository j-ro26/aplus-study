import { Link, useParams } from 'react-router'
import { getExam } from '../lib/content'
import { PRACTICE_LENGTHS, type PracticeLength, practiceExamUrl } from '../lib/practiceExamIds'
import { PASS_PERCENT } from '../lib/useProgress'
import NotFoundPage from './NotFoundPage'

// The real exams' passing scores, on CompTIA's 100–900 scale (from comptia.org, checked Dec 2026)
const COMPTIA_PASSING_SCORE: Record<string, number> = { core1: 675, core2: 700 }

// Explains the practice exam and lets the learner choose a length.
export default function PracticeStartPage() {
  const { exam: examId = '' } = useParams()
  const exam = getExam(examId)
  if (!exam) return <NotFoundPage />

  const lengths = Object.keys(PRACTICE_LENGTHS) as PracticeLength[]

  return (
    <>
      <p className="text-sm text-slate-400">
        <Link to="/" className="hover:underline">
          Home
        </Link>{' '}
        · {exam.title} ({exam.code})
      </p>
      <h1 className="mt-1 text-3xl font-bold">{exam.title} practice exam</h1>
      <p className="mt-2 text-slate-300">
        A timed test with questions from every domain, mixed together like the real exam. Each domain
        gets its share of questions based on its weight on the real exam.
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {lengths.map((length) => {
          const { label, questions, minutes } = PRACTICE_LENGTHS[length]
          return (
            <li key={length}>
              <Link
                to={practiceExamUrl(exam.id, length)}
                className="block h-full rounded-lg border border-slate-800 bg-slate-900 px-5 py-4 hover:border-sky-500"
              >
                <span className="block text-lg font-semibold">{label} →</span>
                <span className="mt-1 block text-sm text-slate-400">
                  {questions} questions · {minutes} minutes
                </span>
              </Link>
            </li>
          )
        })}
      </ul>

      <section className="mt-8 rounded-lg border border-slate-800 bg-slate-900 p-5">
        <h2 className="text-lg font-semibold">How it works</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">
          <li>You won't see whether you're right until the end, just like the real exam.</li>
          <li>Move back and forth between questions, and flag any you want to come back to.</li>
          <li>When the clock reaches zero, the exam is submitted. Unanswered questions count as wrong.</li>
          <li>Leaving the page before you finish cancels the exam.</li>
          <li>Afterwards, you'll see your score by domain and can review every question.</li>
        </ul>
        <p className="mt-4 text-sm text-slate-400">
          About scores: the real {exam.title} exam reports a score from 100 to 900, and you need{' '}
          {COMPTIA_PASSING_SCORE[exam.id]} to pass. That scale can't be converted into a percentage,
          so this app uses its usual goal of {PASS_PERCENT}%. The real exam can also include
          performance-based questions (hands-on tasks), which this practice exam doesn't have.
        </p>
      </section>
    </>
  )
}
