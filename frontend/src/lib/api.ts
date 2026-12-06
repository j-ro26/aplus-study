// Every call to the backend goes through this file, so components never use fetch() directly.

import type { AttemptResult, ProgressByLesson } from '../types/progress'

// Where the backend runs. Set VITE_API_URL in a .env file to point somewhere else.
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

export class ApiError extends Error {}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init?.headers },
    })
  } catch {
    // fetch only throws when the server can't be reached at all
    throw new ApiError("Can't reach the server. Is the backend running?")
  }
  if (!response.ok) {
    throw new ApiError(`The server returned an error (${response.status}).`)
  }
  return (await response.json()) as T
}

// The API uses Python-style snake_case names; the frontend uses camelCase.
type ApiProgress = {
  lessons: Record<
    string,
    { best_percent: number; passed: boolean; attempts: number; last_attempt_at: string }
  >
}

export async function fetchProgress(learnerId: string): Promise<ProgressByLesson> {
  const data = await request<ApiProgress>(`/learners/${learnerId}/progress`)

  const progress: ProgressByLesson = {}
  for (const [lessonId, lesson] of Object.entries(data.lessons)) {
    progress[lessonId] = {
      bestPercent: lesson.best_percent,
      passed: lesson.passed,
      attempts: lesson.attempts,
      lastAttemptAt: lesson.last_attempt_at,
    }
  }
  return progress
}

// Sends the chosen answers; the server grades them and saves the attempt.
export async function submitAttempt(
  learnerId: string,
  lessonId: string,
  answers: (number | null)[],
): Promise<AttemptResult> {
  return request<AttemptResult>(`/learners/${learnerId}/attempts`, {
    method: 'POST',
    body: JSON.stringify({ lesson_id: lessonId, answers }),
  })
}
