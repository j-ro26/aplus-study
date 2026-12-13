import { Link, useParams } from 'react-router'
import { primaryButton, secondaryButton } from '../components/buttonStyles'
import ExamRunner from '../components/ExamRunner'
import LessonBreakdown from '../components/LessonBreakdown'
import { getExam } from '../lib/content'
import type { AnsweredQuestion } from '../lib/lessonBreakdown'
import { breakdownByDomain, pickPracticeQuestions } from '../lib/practiceExam'
import {
  isPracticeLength,
  MISSED_URL,
  PRACTICE_LENGTHS,
  practiceExamId,
  practiceExamUrl,
} from '../lib/quizIds'
import { PASS_PERCENT } from '../lib/useProgress'
import type { AttemptResult } from '../types/progress'
import NotFoundPage from './NotFoundPage'

// A timed practice exam for one exam (Core 1 or Core 2), in the chosen length.
export default function PracticeExamPage() {
  const { exam: examId = '', length = '' } = useParams()
  const exam = getExam(examId)
  if (!exam || !isPracticeLength(length)) return <NotFoundPage />

  const { label, minutes } = PRACTICE_LENGTHS[length]
  const quizId = practiceExamId(exam.id, length)

  return (
    <ExamRunner
      key={quizId} // a fresh exam if the URL changes to another exam or length
      quizId={quizId}
      minutes={minutes}
      header={
        <>
          <p className="text-sm text-slate-400">
            <Link to={practiceExamUrl(exam.id)} className="hover:underline">
              {exam.title} practice exam
            </Link>
          </p>
          <h1 className="mt-1 text-2xl font-bold">
            {exam.title} {label.toLowerCase()}
          </h1>
        </>
      }
      pickQuestions={() => pickPracticeQuestions(exam, length)}
      renderOutcome={(result, answered) => (
        <ExamOutcome examId={exam.id} result={result} answered={answered} />
      )}
    />
  )
}

function ExamOutcome({
  examId,
  result,
  answered,
}: {
  examId: string
  result: AttemptResult
  answered: AnsweredQuestion[]
}) {
  const domains = breakdownByDomain(examId, answered)

  return (
    <>
      {result.passed ? (
        <p className="mt-4 text-lg font-semibold text-emerald-400">
          Passed! You reached the {PASS_PERCENT}% goal. ✓
        </p>
      ) : (
        <p className="mt-4 text-lg font-semibold text-rose-400">
          Not yet. The goal is {PASS_PERCENT}%. Study the domains marked "Needs review" below, then try
          another exam.
        </p>
      )}

      <section className="mt-8 text-left">
        <h2 className="text-xl font-bold">Results by domain</h2>
        <table className="mt-3 w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-left text-slate-400">
              <th className="py-2 pr-3 font-semibold">Domain</th>
              <th className="py-2 pr-3 font-semibold">Correct</th>
              <th className="py-2 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {domains.map(({ domain, correct, total }) => {
              const needsReview = (correct / total) * 100 < PASS_PERCENT
              return (
                <tr key={domain.slug} className="border-b border-slate-800">
                  <td className="py-2 pr-3">
                    <Link to={`/${examId}/${domain.slug}`} className="text-sky-400 hover:underline">
                      {domain.number} {domain.title}
                    </Link>
                  </td>
                  <td className="py-2 pr-3 whitespace-nowrap">
                    {correct} of {total}
                  </td>
                  <td
                    className={`py-2 font-semibold whitespace-nowrap ${needsReview ? 'text-rose-400' : 'text-emerald-400'}`}
                  >
                    {needsReview ? 'Needs review' : '✓ Good'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>

      {/* The lesson table can be long, so it starts folded up */}
      <details className="mt-6 text-left">
        <summary className="cursor-pointer font-semibold text-sky-400">Show results by lesson</summary>
        <LessonBreakdown answered={answered} />
      </details>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to={MISSED_URL} className={secondaryButton}>
          Practice missed questions
        </Link>
        <Link to={practiceExamUrl(examId)} className={primaryButton}>
          Choose another practice exam
        </Link>
      </div>
    </>
  )
}
