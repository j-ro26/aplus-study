// Practicing the questions a learner got wrong.

import type { AskedQuestion, ExamId } from '../types/content'
import { findQuestion, getExams } from './content'
import { MISSED_REVIEW_SIZE } from './quizIds'
import { shuffledIndexes } from './shuffle'

// Which exam a question is from, by its ref: "core1-2-03:q4" → "core1"
export function examOf(ref: string): string {
  return ref.split('-')[0]
}

// How many missed questions each exam has, in exam order, skipping exams with none.
export function countMissedByExam(refs: string[]): { examId: ExamId; title: string; count: number }[] {
  return getExams()
    .map((exam) => ({
      examId: exam.id,
      title: exam.title,
      count: refs.filter((ref) => examOf(ref) === exam.id).length,
    }))
    .filter((row) => row.count > 0)
}

// One practice round: up to MISSED_REVIEW_SIZE missed questions in random order,
// from one exam (or from all of them when examId is null).
export function pickMissedQuestions(
  refs: string[],
  examId: string | null,
  random: () => number = Math.random,
): AskedQuestion[] {
  const asked = refs
    .filter((ref) => examId === null || examOf(ref) === examId)
    .flatMap((ref) => {
      const question = findQuestion(ref)
      return question ? [{ ref, question }] : [] // skip questions removed from the content
    })
  return shuffledIndexes(asked.length, random)
    .slice(0, MISSED_REVIEW_SIZE)
    .map((i) => asked[i])
}
