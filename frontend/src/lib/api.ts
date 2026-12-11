// Every call to the backend goes through this file, so components never use fetch() directly.

import type { Question } from '../types/content'
import type {
  AttemptDetail,
  AttemptResult,
  AttemptSummary,
  ProgressByLesson,
} from '../types/progress'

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
