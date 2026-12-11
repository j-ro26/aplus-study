// Shapes of the study content. TypeScript uses these to check we use the data correctly.

export type ExamId = 'core1' | 'core2'

export type Domain = {
  slug: string // folder name, e.g. "2-networking"
  number: string // "2.0"
  title: string
  weight: number // percent of the exam
}

export type Exam = {
  id: ExamId
  code: string // "220-1201"
  title: string
  domains: Domain[]
}

export type Lesson = {
  id: string // "core1-2-01"
  title: string
  objective: string // CompTIA objective, e.g. "2.1"
  order: number
  exam: ExamId
  domain: string // domain slug
  slug: string // file name without .md, e.g. "01-tcp-udp-ports"
  body: string // Markdown text after the front matter
}

export type Question = {
  id: string // "q1"
  type: 'single' // one correct choice (more types may come later)
  prompt: string
  choices: string[]
  answer: number // position of the correct choice in `choices`, starting at 0
  explanation: string // shown after answering, right or wrong
  lessonId?: string // domain review questions only: which lesson the question tests
}

// One quiz per lesson, stored next to it as <lesson-file-name>.quiz.json
export type Quiz = {
  lessonId: string
  questions: Question[]
}

// A bigger end-of-domain quiz, stored as domain-review.json in the domain's folder. Each attempt asks
// all of `questions` (written just for the review) plus `fromLessons` random questions from the
// domain's lesson quizzes.
export type DomainReview = {
  id: string // "core1-2-review"
  title: string
  fromLessons: number
  questions: Question[]
  exam: ExamId // added from the file's folder when loading
  domain: string
}

// One question as asked in a quiz run. `ref` names it uniquely across all quizzes,
// as "<quiz id>:<question id>" (e.g. "core1-2-01:q3"), so the server knows exactly what was asked.
export type AskedQuestion = {
  ref: string
  question: Question
}

// The result of parseFrontMatter
export type FrontMatter = {
  data: Record<string, string | number>
  body: string
}
