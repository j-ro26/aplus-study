import { beforeEach, describe, expect, test } from 'vitest'
import { getLessonProgress, isLessonComplete, resetProgress, saveQuizResult } from './progressStore'

describe('progressStore', () => {
  // Start every test with empty storage so tests don't affect each other
  beforeEach(() => {
    resetProgress()
  })

  test('a lesson with no attempts has no progress', () => {
    expect(getLessonProgress('core1-2-01')).toBe(null)
    expect(isLessonComplete('core1-2-01')).toBe(false)
  })

  test('passing a quiz completes the lesson', () => {
    saveQuizResult('core1-2-01', 86, true)

    expect(isLessonComplete('core1-2-01')).toBe(true)
    expect(getLessonProgress('core1-2-01')?.bestPercent).toBe(86)
  })

  test('failing a quiz does not complete the lesson', () => {
    saveQuizResult('core1-2-01', 50, false)

    expect(isLessonComplete('core1-2-01')).toBe(false)
  })

  test('keeps the best score and stays passed after a worse attempt', () => {
    saveQuizResult('core1-2-01', 100, true)
    saveQuizResult('core1-2-01', 40, false)

    expect(getLessonProgress('core1-2-01')).toMatchObject({ bestPercent: 100, passed: true })
  })

  test('lessons are tracked separately', () => {
    saveQuizResult('core1-2-01', 100, true)

    expect(isLessonComplete('core1-2-02')).toBe(false)
  })

  test('survives corrupted storage', () => {
    localStorage.setItem('aplus-study:progress:v1', 'not json{')

    expect(getLessonProgress('core1-2-01')).toBe(null)
  })
})
