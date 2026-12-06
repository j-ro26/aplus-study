// Until accounts arrive in Phase 4, each browser gets a random anonymous id that the
// backend uses to keep its progress separate from everyone else's.

const STORAGE_KEY = 'aplus-study:learner-id'

let fallbackId: string | null = null // used if the browser blocks storage

export function getLearnerId(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return saved

    const id = crypto.randomUUID() // e.g. "3b241101-e2bb-4255-8caf-4136c566a962"
    localStorage.setItem(STORAGE_KEY, id)
    return id
  } catch {
    fallbackId ??= crypto.randomUUID()
    return fallbackId
  }
}
