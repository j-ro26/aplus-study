import { Link, useParams } from 'react-router'
import { primaryButton, secondaryButton } from '../components/buttonStyles'
import LessonBreakdown from '../components/LessonBreakdown'
import QuizRunner from '../components/QuizRunner'
import { getDomain, getDomainReview, getExam } from '../lib/content'
import type { AnsweredQuestion } from '../lib/lessonBreakdown'
import { pickReviewQuestions } from '../lib/quizQuestions'
import { PASS_PERCENT } from '../lib/useProgress'
import type { DomainReview } from '../types/content'
import type { AttemptResult } from '../types/progress'
import NotFoundPage from './NotFoundPage'

// The big end-of-domain quiz: new questions mixed with random questions from the domain's lessons.
export default function DomainReviewPage() {
  const { exam: examId = '', domain: domainSlug = '' } = useParams()
  const domain = getDomain(examId, domainSlug)
  const review = getDomainReview(examId, domainSlug)
  if (!domain || !review) return <NotFoundPage />

  return (
    <QuizRunner
      key={review.id}
      quizId={review.id}
      header={
        <>
          <p className="text-sm text-slate-400">
            <Link to={`/${examId}/${domainSlug}`} className="hover:underline">
              {domain.number} {domain.title}
            </Link>{' '}
            · Domain review
          </p>
          <h1 className="mt-1 text-2xl font-bold">{review.title}</h1>
        </>
      }
      pickQuestions={() => pickReviewQuestions(review)}
      renderOutcome={(result, answered) => (
        <ReviewOutcome review={review} result={result} answered={answered} />
      )}
    />
  )
}

function ReviewOutcome({
  review,
  result,
  answered,
}: {
  review: DomainReview
  result: AttemptResult
  answered: AnsweredQuestion[]
}) {
  const domains = getExam(review.exam)?.domains ?? []
  const nextDomain = domains[domains.findIndex((d) => d.slug === review.domain) + 1]

  return (
    <>
      {result.passed ? (
        <p className="mt-4 text-lg font-semibold text-emerald-400">
          Passed! You're ready to move on to the next domain. ✓
        </p>
      ) : (
        <p className="mt-4 text-lg font-semibold text-rose-400">
          Not yet — you need {PASS_PERCENT}%. Study the lessons marked "Needs review" below, then
          try again. Each attempt mixes in different lesson questions.
        </p>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to={`/${review.exam}/${review.domain}`} className={secondaryButton}>
          Back to lessons
        </Link>
        {result.passed && nextDomain && (
          <Link to={`/${review.exam}/${nextDomain.slug}`} className={primaryButton}>
            Next domain: {nextDomain.title} →
          </Link>
        )}
      </div>

      <LessonBreakdown answered={answered} />
    </>
  )
}
