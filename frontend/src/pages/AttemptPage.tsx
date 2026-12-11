import { Link, useParams } from 'react-router'
import { primaryButton, secondaryButton } from '../components/buttonStyles'
import LessonBreakdown from '../components/LessonBreakdown'
import { describeQuiz, getAllDomainReviews } from '../lib/content'
import { formatDate } from '../lib/formatDate'
import { useAttemptDetail } from '../lib/useAttempts'
import type { ReviewedQuestion } from '../types/progress'

// One saved quiz: every question, the learner's answer, the right answer, and the explanation.
// "Save as PDF / Print" opens the browser's print window, where "Save as PDF" is one of the printers.
export default function AttemptPage() {
  const attemptId = Number(useParams().attemptId)
  const attempt = useAttemptDetail(attemptId)

  if (attempt.status === 'loading') return <p className="text-slate-400">Loading…</p>
  if (attempt.status === 'error') {
    return (
      <>
        <p role="alert" className="text-rose-400">
          Couldn't load this quiz. {attempt.error}
        </p>
        <Link to="/history" className="mt-4 inline-block text-sky-400 hover:underline">
          ← Quiz history
        </Link>
      </>
    )
  }

  const data = attempt.data
  const quiz = describeQuiz(data.quizId)
  const isDomainReview = getAllDomainReviews().some((r) => r.id === data.quizId)
  // Questions still in the course, with the learner's answers (for the per-lesson breakdown)
  const answered = data.questions.flatMap(({ ref, question, chosen }) =>
    question ? [{ ref, question, chosen }] : [],
  )

  return (
    <>
      <p className="text-sm text-slate-400 print:hidden">
        <Link to="/history" className="hover:underline">
          ← Quiz history
        </Link>
      </p>
      <h1 className="mt-1 text-3xl font-bold">{quiz.title}</h1>
      <p className="mt-2 text-slate-400">
        {formatDate(data.createdAt)} · {data.correct} of {data.total} correct ({data.percent}%) ·{' '}
        <span className={data.passed ? 'text-emerald-400' : 'text-rose-400'}>
          {data.passed ? 'Passed' : 'Not passed'}
        </span>
      </p>

      <div className="mt-4 flex flex-wrap gap-3 print:hidden">
        <button type="button" onClick={() => window.print()} className={primaryButton}>
          Save as PDF / Print
        </button>
        {quiz.url && (
          <Link to={quiz.url} className={secondaryButton}>
            Go to {quiz.url.endsWith('/review') ? 'domain review' : 'lesson'}
          </Link>
        )}
      </div>

      {isDomainReview && <LessonBreakdown answered={answered} />}

      {!data.detailsSaved ? (
        <p className="mt-8 text-slate-400">
          This quiz was taken before quiz history was added, so only the score was saved.
        </p>
      ) : (
        <ol className="mt-8 space-y-6">
          {data.questions.map((q, i) => (
            <ReviewedQuestionCard key={q.ref} number={i + 1} reviewed={q} />
          ))}
        </ol>
      )}
    </>
  )
}

function ReviewedQuestionCard({ number, reviewed }: { number: number; reviewed: ReviewedQuestion }) {
  const { question, chosen } = reviewed
  if (!question) {
    return (
      <li className="rounded-lg border border-slate-800 bg-slate-900 p-5 text-slate-400">
        {number}. This question has since been removed from the course.
      </li>
    )
  }

  const correct = chosen === question.answer

  return (
    // break-inside-avoid keeps a question from being split across two printed pages
    <li className="break-inside-avoid rounded-lg border border-slate-800 bg-slate-900 p-5">
      <p className="font-semibold">
        {number}. {question.prompt}
      </p>
      <p className={`mt-1 text-sm font-semibold ${correct ? 'text-emerald-400' : 'text-rose-400'}`}>
        {correct ? '✓ Correct' : chosen === null ? '✗ Skipped' : '✗ Incorrect'}
      </p>

      <ul className="mt-3 space-y-1">
        {question.choices.map((choice, i) => {
          const isAnswer = i === question.answer
          const isChosen = i === chosen
          return (
            <li
              key={i}
              className={`rounded border px-3 py-2 ${
                isAnswer
                  ? 'border-emerald-600 bg-emerald-950/40'
                  : isChosen
                    ? 'border-rose-600 bg-rose-950/40'
                    : 'border-slate-800'
              }`}
            >
              {choice}
              {isChosen && <span className="ml-2 text-sm font-semibold">(your answer)</span>}
              {isAnswer && <span className="ml-2 text-sm font-semibold">(correct answer)</span>}
            </li>
          )
        })}
      </ul>

      <p className="mt-3 text-slate-200">
        <span className="font-semibold">Explanation:</span> {question.explanation}
      </p>
    </li>
  )
}
