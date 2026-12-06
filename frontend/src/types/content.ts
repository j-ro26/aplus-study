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

// The result of parseFrontMatter
export type FrontMatter = {
  data: Record<string, string | number>
  body: string
}
