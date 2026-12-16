// Every call to the backend goes through this file, so components never use fetch() directly.

import type { AuthResult, User } from '../types/auth'
import type { Question } from '../types/content'
import type {
  AttemptDetail,
  AttemptResult,
  AttemptSummary,
  ProgressByLesson,
} from '../types/progress'
import { getToken } from './learner'

// Where the backend runs. Set VITE_API_URL in a .env file to point somewhere else.
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

// How long to wait for an answer before giving up. The free server online goes to sleep when
// nobody uses it and can take about a minute to wake up, so this is generous.
const TIMEOUT_MS = 90_000

// `status` is the HTTP status code (e.g. 401 = not signed in), or 0 if the server couldn't be reached.
export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  // Signed-in browsers prove who they are with "Authorization: Bearer <token>"
  const token = getToken()
  const auth: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {}

  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...auth, ...init?.headers },
      // Cancels the request if there's no answer in time, so the page never waits forever
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch (err) {
    // fetch throws when the server can't be reached at all, or when the time limit runs out
    if (err instanceof DOMException && err.name === 'TimeoutError') {
      throw new ApiError('The server took too long to answer. Please try again.', 0)
    }
    throw new ApiError("Can't reach the server. Is the backend running?", 0)
  }
  if (!response.ok) {
    throw new ApiError(await errorMessage(response), response.status)
  }
  return (await response.json()) as T
}

// A tiny "are you there?" request. The answer doesn't matter: it just keeps the free server online
// from falling asleep while someone is using the site (see useKeepServerAwake.ts).
export async function pingServer(): Promise<void> {
  try {
    await fetch(`${API_URL}/health`, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  } catch {
    // Ignore problems here: a real request will show an error if the server is really down
  }
}

// FastAPI sends errors as {"detail": "..."}. Show that message when it's plain text;
// otherwise (e.g. a list of form problems) fall back to a general one.
async function errorMessage(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { detail?: unknown }
    if (typeof body.detail === 'string') return body.detail
  } catch {
    // not JSON
  }
  return `The server returned an error (${response.status}).`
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

// Sends which questions were asked and the chosen answers; the server grades and saves the attempt.
export async function submitAttempt(
  learnerId: string,
  quizId: string,
  questionRefs: string[],
  answers: (number | null)[],
): Promise<AttemptResult> {
  const data = await request<ApiScore & { attempt_id: number }>(`/learners/${learnerId}/attempts`, {
    method: 'POST',
    body: JSON.stringify({ lesson_id: quizId, question_ids: questionRefs, answers }),
  })
  return {
    attemptId: data.attempt_id,
    correct: data.correct,
    total: data.total,
    percent: data.percent,
    passed: data.passed,
  }
}

type ApiScore = { correct: number; total: number; percent: number; passed: boolean }
type ApiAttemptSummary = ApiScore & { id: number; lesson_id: string; created_at: string }
type ApiAttemptDetail = ApiAttemptSummary & {
  details_saved: boolean
  questions: { question_id: string; chosen: number | null; question: Question | null }[]
}

function toSummary(data: ApiAttemptSummary): AttemptSummary {
  return {
    id: data.id,
    quizId: data.lesson_id,
    correct: data.correct,
    total: data.total,
    percent: data.percent,
    passed: data.passed,
    createdAt: data.created_at,
  }
}

// The learner's quiz history, newest first.
export async function fetchAttempts(learnerId: string): Promise<AttemptSummary[]> {
  const data = await request<ApiAttemptSummary[]>(`/learners/${learnerId}/attempts`)
  return data.map(toSummary)
}

// One saved quiz with every question and the learner's answers.
export async function fetchAttempt(learnerId: string, attemptId: number): Promise<AttemptDetail> {
  const data = await request<ApiAttemptDetail>(`/learners/${learnerId}/attempts/${attemptId}`)
  return {
    ...toSummary(data),
    detailsSaved: data.details_saved,
    questions: data.questions.map((q) => ({
      ref: q.question_id,
      chosen: q.chosen,
      question: q.question,
    })),
  }
}

// Questions whose latest answer was wrong, as refs like "core1-2-03:q4".
export async function fetchMissed(learnerId: string): Promise<string[]> {
  const data = await request<{ question_ids: string[] }>(`/learners/${learnerId}/missed`)
  return data.question_ids
}

// --- Accounts -------------------------------------------------------------------------------

type ApiUser = { email: string; learner_id: string }
type ApiAuthResult = { access_token: string; user: ApiUser }

function toUser(data: ApiUser): User {
  return { email: data.email, learnerId: data.learner_id }
}

function toAuthResult(data: ApiAuthResult): AuthResult {
  return { token: data.access_token, user: toUser(data.user) }
}

// guestId: this browser's guest id, so its progress moves into the account.
export async function signUp(email: string, password: string, guestId: string): Promise<AuthResult> {
  const data = await request<ApiAuthResult>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password, guest_id: guestId }),
  })
  return toAuthResult(data)
}

export async function logIn(email: string, password: string, guestId: string): Promise<AuthResult> {
  const data = await request<ApiAuthResult>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, guest_id: guestId }),
  })
  return toAuthResult(data)
}

// Who the saved token belongs to. Fails with status 401 if the token has expired.
export async function fetchMe(): Promise<User> {
  return toUser(await request<ApiUser>('/auth/me'))
}
