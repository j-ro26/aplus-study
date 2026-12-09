import type { Lesson } from '../types/content'
import type { ProgressByLesson } from '../types/progress'
import { getExams, getLessonsInDomain } from './content'

// Every lesson in study order: Core 1 domain 1 → ... → Core 2 domain 4.
export function getLessonsInStudyOrder(): Lesson[] {
  return getExams().flatMap((exam) =>
    exam.domains.flatMap((domain) => getLessonsInDomain(exam.id, domain.slug)),
  )
}

export function countCompleted(lessons: Lesson[], progress: ProgressByLesson): number {
  return lessons.filter((lesson) => progress[lesson.id]?.passed).length
}

// "Continue where you left off": the first lesson, in study order, that isn't passed yet.
export function findNextLesson(
  progress: ProgressByLesson,
  lessons: Lesson[] = getLessonsInStudyOrder(),
): Lesson | undefined {
  return lessons.find((lesson) => !progress[lesson.id]?.passed)
}
