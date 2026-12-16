// A stand-in for src/lib/api.ts used by every test (see setup.ts), so tests don't need the
// real backend running. It keeps attempts in memory and grades them the same way the server does.

import { findQuestion } from '../lib/content'
import { getToken } from '../lib/learner'
import type { AuthResult, User } from '../types/auth'
import type {
  AttemptDetail,
  AttemptResult,
  AttemptSummary,
  ProgressByLesson,
} from '../types/progress'

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

type Attempt = AttemptSummary & { questionRefs: string[]; answers: (number | null)[] }

let attempts: Attempt[] = []
let serverDown = false
// Accounts: email → password. The fake keeps one shared list of attempts, so a guest's
// progress is automatically "moved" into the account, like on the real server.
let users = new Map<string, string>()

export function resetFakeApi(): void {
  attempts = []
  serverDown = false
  users = new Map()
  pings = 0
}

// Lets tests start with an existing account
export function addFakeUser(email: string, password: string): void {
  users.set(email.toLowerCase(), password)
}

export function setServerDown(down: boolean): void {
  serverDown = down
}

// What tests check: which quiz, the score, and pass/fail of each saved attempt
export function getFakeAttempts(): { quizId: string; percent: number; passed: boolean }[] {
  return attempts.map(({ quizId, percent, passed }) => ({ quizId, percent, passed }))
}

// How many times the page sent an "are you there?" request (see useKeepServerAwake.ts)
let pings = 0
export function getPingCount(): number {
  return pings
}
export async function pingServer(): Promise<void> {
  pings++
}

function checkServer(): void {
  if (serverDown) throw new ApiError("Can't reach the server. Is the backend running?", 0)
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
    throw new ApiError('The server returned an error (422).', 422)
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
  if (!attempt) throw new ApiError('Attempt not found', 404)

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

// Same rule as the server: go through attempts oldest first, keep whether each question's
// latest answer was right, and return the ones that weren't.
export async function fetchMissed(_learnerId: string): Promise<string[]> {
  checkServer()
  const latestRight = new Map<string, boolean>()
  for (const attempt of attempts) {
    attempt.questionRefs.forEach((ref, i) => {
      latestRight.set(ref, attempt.answers[i] === findQuestion(ref)?.answer)
    })
  }
  return [...latestRight].filter(([, right]) => !right).map(([ref]) => ref)
}

// --- Accounts (same rules and messages as the real server) ----------------------------------

function fakeUser(email: string): User {
  return { email, learnerId: `account-${email}` }
}

function signedIn(email: string): AuthResult {
  return { token: `fake-token:${email}`, user: fakeUser(email) }
}

export async function signUp(email: string, password: string, _guestId: string): Promise<AuthResult> {
  checkServer()
  const key = email.toLowerCase()
  if (password.length < 12) throw new ApiError('Password must be at least 12 characters.', 422)
  if (users.has(key)) {
    throw new ApiError('An account with this email already exists. Try logging in.', 409)
  }
  users.set(key, password)
  return signedIn(key)
}

export async function logIn(email: string, password: string, _guestId: string): Promise<AuthResult> {
  checkServer()
  const key = email.toLowerCase()
  if (users.get(key) !== password) throw new ApiError('Incorrect email or password.', 401)
  return signedIn(key)
}

export async function fetchMe(): Promise<User> {
  checkServer()
  const email = getToken()?.replace('fake-token:', '')
  if (!email || !users.has(email)) {
    throw new ApiError('Your sign-in has expired. Please log in again.', 401)
  }
  return fakeUser(email)
}
