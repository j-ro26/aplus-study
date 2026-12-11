// Groups a quiz's answers by lesson, so a learner can see which lessons they need to study more.

import type { Lesson, Question } from '../types/content'
import { getAllLessons } from './content'
import { PASS_PERCENT } from './useProgress'

export type AnsweredQuestion = {
  ref: string // "<quiz id>:<question id>"
  question: Question
  chosen: number | null
}

export type LessonScore = {
  lesson: Lesson
  correct: number
  total: number
  needsReview: boolean // scored below the pass mark on this lesson's questions
}

// Which lesson a question tests: review questions say so in `lessonId`; lesson quiz questions
// belong to the lesson in their ref ("core1-2-03:q2" → "core1-2-03").
function lessonIdOf({ ref, question }: AnsweredQuestion): string {
  return question.lessonId ?? ref.split(':')[0]
}

// One entry per lesson that had questions in this quiz. Lessons that need review come first,
// then the rest; each group is in the order the lessons are taught.
export function breakdownByLesson(answered: AnsweredQuestion[]): LessonScore[] {
  const lessons = getAllLessons()
  const scores = new Map<string, LessonScore>()

  for (const item of answered) {
    const lesson = lessons.find((l) => l.id === lessonIdOf(item))
    if (!lesson) continue // a question not tied to a known lesson

    const score = scores.get(lesson.id) ?? { lesson, correct: 0, total: 0, needsReview: false }
    score.total += 1
    if (item.chosen === item.question.answer) score.correct += 1
    scores.set(lesson.id, score)
  }

  for (const score of scores.values()) {
    score.needsReview = (score.correct / score.total) * 100 < PASS_PERCENT
  }

  return [...scores.values()].sort(
    (a, b) => Number(b.needsReview) - Number(a.needsReview) || a.lesson.order - b.lesson.order,
  )
}
