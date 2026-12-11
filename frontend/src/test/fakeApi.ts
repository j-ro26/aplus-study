// A stand-in for src/lib/api.ts used by every test (see setup.ts), so tests don't need the
// real backend running. It keeps attempts in memory and grades them the same way the server does.

import { findQuestion } from '../lib/content'
import type {
  AttemptDetail,
  AttemptResult,
  AttemptSummary,
  ProgressByLesson,
} from '../types/progress'

export class ApiError extends Error {}

type Attempt = AttemptSummary & { questionRefs: string[]; answers: (number | null)[] }

let attempts: Attempt[] = []
let serverDown = false

export function resetFakeApi(): void {
  attempts = []
  serverDown = false
}

export function setServerDown(down: boolean): void {
  serverDown = down
}

// What tests check: which quiz, the score, and pass/fail of each saved attempt
export function getFakeAttempts(): { quizId: string; percent: number; passed: boolean }[] {
  return attempts.map(({ quizId, percent, passed }) => ({ quizId, percent, passed }))
}

function checkServer(): void {
  if (serverDown) throw new ApiError("Can't reach the server. Is the backend running?")
}

export async function fetchProgress(_learnerId: string): Promise<ProgressByLesson> {
  checkServer()
  const progress: ProgressByLesson = {}
  for (const attempt of attempts) {
    const current = progress[attempt.quizId]
    progress[attempt.quizId] = {
      bestPercent: Math.max(attempt.percent, current?.bestPercent ?? 0),
      passed: attempt.passed || (current?.passed ?? false),
      attempts: (current?.attempts ?? 0) + 1,
      lastAttemptAt: attempt.createdAt,
    }
  }
  return progress
}

export async function submitAttempt(
  _learnerId: string,
  quizId: string,
  questionRefs: string[],
  answers: (number | null)[],
): Promise<AttemptResult> {
  checkServer()
  const questions = questionRefs.map((ref) => findQuestion(ref))
  if (questions.some((q) => q === undefined) || questions.length !== answers.length) {
    throw new ApiError('The server returned an error (422).')
  }

  const total = questions.length
  const correct = questions.filter((q, i) => answers[i] === q!.answer).length
  const share = correct / total
  const attempt: Attempt = {
    id: attempts.length + 1,
    quizId,
    correct,
    total,
    percent: Math.round(share * 100),
    passed: share >= 0.8,
    createdAt: new Date(2026, 11, 10, 9, attempts.length).toISOString(),
    questionRefs,
    answers,
  }
  attempts.push(attempt)
  return {
    attemptId: attempt.id,
    correct,
    total,
    percent: attempt.percent,
    passed: attempt.passed,
  }
}

export async function fetchAttempts(_learnerId: string): Promise<AttemptSummary[]> {
  checkServer()
  return [...attempts]
    .reverse() // newest first
    .map(({ questionRefs: _q, answers: _a, ...summary }) => summary)
}

export async function fetchAttempt(_learnerId: string, attemptId: number): Promise<AttemptDetail> {
  checkServer()
  const attempt = attempts.find((a) => a.id === attemptId)
  if (!attempt) throw new ApiError('The server returned an error (404).')

  const { questionRefs, answers, ...summary } = attempt
  return {
    ...summary,
    detailsSaved: true,
    questions: questionRefs.map((ref, i) => ({
      ref,
      chosen: answers[i],
      question: findQuestion(ref) ?? null,
    })),
  }
}
