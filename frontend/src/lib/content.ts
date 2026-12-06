import curriculum from '../../../content/curriculum.json'
import type { Domain, Exam, ExamId, Lesson, Quiz } from '../types/content'
import { parseFrontMatter } from './frontMatter'

// Vite finds every lesson file at build time and bundles its text into the app.
// The result maps each file path to its raw text:
//   { "../../../content/core1/2-networking/01-tcp-udp-ports.md": "---\nid: ..." }
const lessonFiles = import.meta.glob('../../../content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

// Same idea for quizzes: every *.quiz.json file, already turned into an object.
const quizFiles = import.meta.glob('../../../content/**/*.quiz.json', {
  import: 'default',
  eager: true,
}) as Record<string, Quiz>

const exams = curriculum.exams as Exam[]

// Pulls exam, domain, and slug out of a path like ".../content/core1/2-networking/01-tcp.md"
function parsePath(path: string) {
  const match = path.match(/content\/(core\d)\/([^/]+)\/([^/]+)\.md$/)
  if (!match) throw new Error(`Lesson file is in an unexpected place: ${path}`)
  return { exam: match[1] as ExamId, domain: match[2], slug: match[3] }
}

let cachedLessons: Lesson[] | null = null

// Parses every lesson once, then reuses the result.
export function getAllLessons(): Lesson[] {
  if (cachedLessons) return cachedLessons

  cachedLessons = Object.entries(lessonFiles).map(([path, text]) => {
    const { exam, domain, slug } = parsePath(path)
    const { data, body } = parseFrontMatter(text)
    return {
      id: String(data.id),
      title: String(data.title),
      objective: String(data.objective),
      order: Number(data.order),
      exam,
      domain,
      slug,
      body,
    }
  })
  return cachedLessons
}

export function getExams(): Exam[] {
  return exams
}

export function getExam(examId: string): Exam | undefined {
  return exams.find((exam) => exam.id === examId)
}

export function getDomain(examId: string, domainSlug: string): Domain | undefined {
  return getExam(examId)?.domains.find((domain) => domain.slug === domainSlug)
}

// Counts lessons from file paths alone, without reading their front matter.
export function countLessons(examId: string, domainSlug: string): number {
  return Object.keys(lessonFiles).filter((path) => {
    const { exam, domain } = parsePath(path)
    return exam === examId && domain === domainSlug
  }).length
}

export function getLessonsInDomain(examId: string, domainSlug: string): Lesson[] {
  return getAllLessons()
    .filter((lesson) => lesson.exam === examId && lesson.domain === domainSlug)
    .sort((a, b) => a.order - b.order)
}

export function getLesson(examId: string, domainSlug: string, slug: string): Lesson | undefined {
  return getLessonsInDomain(examId, domainSlug).find((lesson) => lesson.slug === slug)
}

export function lessonUrl(lesson: Lesson): string {
  return `/${lesson.exam}/${lesson.domain}/${lesson.slug}`
}

export function quizUrl(lesson: Lesson): string {
  return `${lessonUrl(lesson)}/quiz`
}

export function getAllQuizzes(): Quiz[] {
  return Object.values(quizFiles)
}

export function getQuiz(lessonId: string): Quiz | undefined {
  return getAllQuizzes().find((quiz) => quiz.lessonId === lessonId)
}
