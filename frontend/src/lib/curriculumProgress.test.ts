import { describe, expect, test } from 'vitest'
import type { Lesson } from '../types/content'
import type { LessonProgress } from '../types/progress'
import { countCompleted, findNextLesson, getLessonsInStudyOrder } from './curriculumProgress'

function lesson(id: string): Lesson {
  return { id, title: id, objective: '1.1', order: 1, exam: 'core1', domain: 'd', slug: id, body: '' }
}

function progress(passed: boolean): LessonProgress {
  return { bestPercent: passed ? 100 : 40, passed, attempts: 1, lastAttemptAt: '2026-12-06T00:00:00Z' }
}

const lessons = [lesson('a'), lesson('b'), lesson('c')]

describe('countCompleted', () => {
  test('counts only passed lessons', () => {
    expect(countCompleted(lessons, { a: progress(true), b: progress(false) })).toBe(1)
  })
})

describe('findNextLesson', () => {
  test('with no progress, it is the first lesson', () => {
    expect(findNextLesson({}, lessons)?.id).toBe('a')
  })
  test('skips passed lessons', () => {
    expect(findNextLesson({ a: progress(true) }, lessons)?.id).toBe('b')
  })
  test('a failed attempt is not finished', () => {
    expect(findNextLesson({ a: progress(true), b: progress(false) }, lessons)?.id).toBe('b')
  })
  test('nothing left when everything is passed', () => {
    const allPassed = { a: progress(true), b: progress(true), c: progress(true) }
    expect(findNextLesson(allPassed, lessons)).toBeUndefined()
  })
})

describe('getLessonsInStudyOrder', () => {
  test('lists the real lessons in order', () => {
    const ids = getLessonsInStudyOrder().map((l) => l.id)
    expect(ids.slice(0, 3)).toEqual(['core1-2-01', 'core1-2-03', 'core1-2-04'])
  })
})
