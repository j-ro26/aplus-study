// Things this browser remembers between visits (in localStorage):
// - a random **guest id**, so people can study without an account. Its progress moves into an
//   account when they sign up or log in.
// - the **sign-in token** once someone logs in (see lib/auth.tsx).
//
// localStorage can throw (e.g. some private-browsing modes block it), so every use is wrapped
// in try/catch and falls back to memory, which lasts until the page is closed.

const GUEST_KEY = 'aplus-study:learner-id'
const TOKEN_KEY = 'aplus-study:token'

let fallbackId: string | null = null
let fallbackToken: string | null = null

export function getLearnerId(): string {
  try {
    const saved = localStorage.getItem(GUEST_KEY)
    if (saved) return saved

    const id = crypto.randomUUID() // e.g. "3b241101-e2bb-4255-8caf-4136c566a962"
    localStorage.setItem(GUEST_KEY, id)
    return id
  } catch {
    fallbackId ??= crypto.randomUUID()
    return fallbackId
  }
}

// Start a fresh guest id, e.g. after logging out, so the next guest starts with no progress.
export function resetGuestId(): void {
  fallbackId = null
  try {
    localStorage.removeItem(GUEST_KEY)
  } catch {
    // nothing saved, nothing to remove
  }
}

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return fallbackToken
  }
}

export function saveToken(token: string): void {
  fallbackToken = token
  try {
    localStorage.setItem(TOKEN_KEY, token)
  } catch {
    // kept in memory only
  }
}

export function clearToken(): void {
  fallbackToken = null
  try {
    localStorage.removeItem(TOKEN_KEY)
  } catch {
    // nothing saved, nothing to remove
  }
}
