// Shapes of account data coming back from the backend API.

export type User = {
  email: string
  learnerId: string // the account's own learner id: its progress is stored under this
}

export type AuthResult = {
  token: string // the sign-in token, sent back with every request
  user: User
}
