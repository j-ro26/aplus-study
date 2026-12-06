import { describe, expect, test } from 'vitest'
import { getAllLessons, getAllQuizzes, getExam } from './content'

// These tests check the study CONTENT for mistakes, so a typo in a .md or .quiz.json file
// gets caught by `npm test` instead of breaking a page.

describe('lesson files', () => {
  const lessons = getAllLessons()

  test.each(lessons.map((l) => [l.slug, l]))('%s has an id, title, objective, and order', (_, lesson) => {
    expect(lesson.id).toMatch(/^core[12]-\d-\d{2}$/)
    expect(lesson.title).not.toBe('undefined')
    expect(lesson.objective).toMatch(/^\d\.\d+$/)
    expect(Number.isInteger(lesson.order)).toBe(true)
  })

  test.each(lessons.map((l) => [l.slug, l]))('%s is in a domain listed in curriculum.json', (_, lesson) => {
    const domains = getExam(lesson.exam)?.domains.map((d) => d.slug)
    expect(domains).toContain(lesson.domain)
  })

  test('lesson ids are unique', () => {
    const ids = lessons.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('quiz files', () => {
  const lessonIds = getAllLessons().map((l) => l.id)

  test.each(getAllQuizzes().map((q) => [q.lessonId, q]))('quiz for %s is valid', (_, quiz) => {
    expect(lessonIds).toContain(quiz.lessonId)
    expect(quiz.questions.length).toBeGreaterThan(0)

    const questionIds = quiz.questions.map((q) => q.id)
    expect(new Set(questionIds).size).toBe(questionIds.length)

    for (const question of quiz.questions) {
      expect(question.choices.length, question.id).toBeGreaterThanOrEqual(2)
      expect(question.answer, question.id).toBeGreaterThanOrEqual(0)
      expect(question.answer, question.id).toBeLessThan(question.choices.length)
      expect(question.explanation, question.id).not.toBe('')
    }
  })
})
