// Saves quiz progress in the browser's localStorage.
// localStorage is a small key → text store built into every browser; it survives page reloads
// but stays on this one browser. In Phase 3 this file will talk to our Python API instead —
// the rest of the app only uses the functions below, so nothing else will need to change.

export type LessonProgress = {
  bestPercent: number // highest quiz score so far, 0–100
  passed: boolean // has the quiz been passed at least once?
  lastAttemptAt: string // ISO date/time of the latest attempt
}

type ProgressData = Record<string, LessonProgress> // lessonId → progress

// The "v1" lets us change the format later without misreading old data.
const STORAGE_KEY = 'aplus-study:progress:v1'

function load(): ProgressData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as ProgressData) : {}
  } catch {
    // Storage can be blocked (e.g. some private-browsing modes) or the data corrupted.
    return {}
  }
}

function save(data: ProgressData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // If saving fails, the app still works — progress just isn't remembered.
  }
}

export function getLessonProgress(lessonId: string): LessonProgress | null {
  return load()[lessonId] ?? null
}

export function isLessonComplete(lessonId: string): boolean {
  return getLessonProgress(lessonId)?.passed ?? false
}

// Records a quiz attempt. Keeps the best score, and once passed, a lesson stays passed.
export function saveQuizResult(lessonId: string, percent: number, passed: boolean): LessonProgress {
  const data = load()
  const previous = data[lessonId]
  const updated: LessonProgress = {
    bestPercent: Math.max(percent, previous?.bestPercent ?? 0),
    passed: passed || (previous?.passed ?? false),
    lastAttemptAt: new Date().toISOString(),
  }
  data[lessonId] = updated
  save(data)
  return updated
}

export function resetProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing to do
  }
}
