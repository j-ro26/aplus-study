// A stand-in for src/lib/api.ts used by every test (see setup.ts), so tests don't need the
// real backend running. It keeps attempts in memory and grades them the same way the server does.

import { getQuiz } from '../lib/content'
import type { AttemptResult, ProgressByLesson } from '../types/progress'

export class ApiError extends Error {}

type Attempt = { lessonId: string; percent: number; passed: boolean }

let attempts: Attempt[] = []
let serverDown = false

export function resetFakeApi(): void {
  attempts = []
  serverDown = false
}

export function setServerDown(down: boolean): void {
  serverDown = down
}

export function getFakeAttempts(): Attempt[] {
  return attempts
}

export async function fetchProgress(_learnerId: string): Promise<ProgressByLesson> {
  if (serverDown) throw new ApiError("Can't reach the server. Is the backend running?")

  const progress: ProgressByLesson = {}
  for (const attempt of attempts) {
    const current = progress[attempt.lessonId]
    progress[attempt.lessonId] = {
      bestPercent: Math.max(attempt.percent, current?.bestPercent ?? 0),
      passed: attempt.passed || (current?.passed ?? false),
      attempts: (current?.attempts ?? 0) + 1,
      lastAttemptAt: new Date().toISOString(),
    }
  }
  return progress
}

export async function submitAttempt(
  _learnerId: string,
  lessonId: string,
  answers: (number | null)[],
): Promise<AttemptResult> {
  if (serverDown) throw new ApiError("Can't reach the server. Is the backend running?")

  const quiz = getQuiz(lessonId)
  if (!quiz) throw new ApiError('The server returned an error (404).')

  const total = quiz.questions.length
  const correct = quiz.questions.filter((q, i) => answers[i] === q.answer).length
  const share = correct / total
  const result = { correct, total, percent: Math.round(share * 100), passed: share >= 0.8 }
  attempts.push({ lessonId, percent: result.percent, passed: result.passed })
  return result
}
