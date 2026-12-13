// Practice exams: a timed mix of questions from every domain of one exam, like the real test.

import type { AskedQuestion, Domain, Exam } from '../types/content'
import { getDomainReview, getExam, questionRef } from './content'
import type { AnsweredQuestion } from './lessonBreakdown'
import { domainLessonQuestions } from './quizQuestions'
import { PRACTICE_LENGTHS, type PracticeLength } from './practiceExamIds'
import { shuffledIndexes } from './shuffle'

// Shares `total` questions between domains in proportion to their weights, always adding up to `total`
// ("largest remainder"): each domain gets the whole part of its share, then the leftover questions go
// to the domains with the biggest fractions (ties go to the earlier domain).
// The backend has the same function (split_by_weight) to check the browser's choice — keep them in step.
//   splitByWeight(10, [50, 30, 20]) → [5, 3, 2]
export function splitByWeight(total: number, weights: number[]): number[] {
  const weightSum = weights.reduce((sum, w) => sum + w, 0)
  const exact = weights.map((w) => (total * w) / weightSum)
  const counts = exact.map(Math.floor)
  const leftover = total - counts.reduce((sum, c) => sum + c, 0)
  const byFraction = weights
    .map((_, i) => i)
    .sort((a, b) => exact[b] - counts[b] - (exact[a] - counts[a]) || a - b)
  for (const i of byFraction.slice(0, leftover)) counts[i] += 1
  return counts
}

// Every question that tests a domain: its lesson quizzes plus its domain review's own questions.
export function domainPool(examId: string, domainSlug: string): AskedQuestion[] {
  const review = getDomainReview(examId, domainSlug)
  const reviewQuestions = (review?.questions ?? []).map((question) => ({
    ref: questionRef(review!.id, question.id),
    question,
  }))
  return [...domainLessonQuestions(examId, domainSlug), ...reviewQuestions]
}

// Picks a practice exam: each domain's share of questions at random, then mixes them all together.
export function pickPracticeQuestions(
  exam: Exam,
  length: PracticeLength,
  random: () => number = Math.random,
): AskedQuestion[] {
  const counts = splitByWeight(
    PRACTICE_LENGTHS[length].questions,
    exam.domains.map((d) => d.weight),
  )
  const picked = exam.domains.flatMap((domain, i) => {
    const pool = domainPool(exam.id, domain.slug)
    return shuffledIndexes(pool.length, random)
      .slice(0, counts[i]) // (if a pool is ever too small, this takes all of it — so does the server)
      .map((j) => pool[j])
  })
  return shuffledIndexes(picked.length, random).map((i) => picked[i])
}

export type DomainScore = { domain: Domain; correct: number; total: number }

// Which domain a question belongs to, from its ref: "core1-2-05:q3" and "core1-2-review:q1" → domain 2.
function domainOf(exam: Exam, ref: string): Domain | undefined {
  const number = ref.split(':')[0].split('-')[1] // "core1-2-05" → "2"
  return exam.domains.find((d) => d.slug.startsWith(`${number}-`))
}

// How the learner did in each domain, in exam order.
export function breakdownByDomain(examId: string, answered: AnsweredQuestion[]): DomainScore[] {
  const exam = getExam(examId)
  if (!exam) return []
  const scores = exam.domains.map((domain) => ({ domain, correct: 0, total: 0 }))
  for (const item of answered) {
    const domain = domainOf(exam, item.ref)
    const score = scores.find((s) => s.domain === domain)
    if (!score) continue
    score.total += 1
    if (item.chosen === item.question.answer) score.correct += 1
  }
  return scores.filter((s) => s.total > 0)
}
