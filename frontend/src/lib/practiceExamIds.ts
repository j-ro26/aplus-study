// Names, lengths, and URLs of the practice exams. No imports, so any file can use these safely.

export type PracticeLength = 'quick' | 'full'

// One minute per question. The real A+ exams have up to 90 questions in 90 minutes.
// The backend has the same lengths (PRACTICE_EXAM_LENGTHS in app/config.py) — keep them in step.
export const PRACTICE_LENGTHS: Record<PracticeLength, { label: string; questions: number; minutes: number }> = {
  quick: { label: 'Quick practice', questions: 30, minutes: 30 },
  full: { label: 'Full practice exam', questions: 90, minutes: 90 },
}

export function isPracticeLength(value: string): value is PracticeLength {
  return value === 'quick' || value === 'full'
}

// "core1" + "full" → "core1-practice-full" (the quiz id the server grades)
export function practiceExamId(examId: string, length: PracticeLength): string {
  return `${examId}-practice-${length}`
}

// The reverse: "core1-practice-full" → { examId: "core1", length: "full" }, or null for other quiz ids
export function parsePracticeExamId(quizId: string): { examId: string; length: PracticeLength } | null {
  const match = quizId.match(/^(core\d)-practice-(\w+)$/)
  if (!match || !isPracticeLength(match[2])) return null
  return { examId: match[1], length: match[2] }
}

export function practiceExamUrl(examId: string, length?: PracticeLength): string {
  return length ? `/${examId}/practice/${length}` : `/${examId}/practice`
}
