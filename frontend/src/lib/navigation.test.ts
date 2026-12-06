import { describe, expect, test } from 'vitest'
import {
  findPosition,
  getAdjacentLessons,
  getNextIndex,
  getPreviousIndex,
  isFirstLesson,
  isLastLesson,
} from './navigation'

// How to read a test:
//   expect(WHAT YOUR FUNCTION GIVES BACK).toBe(WHAT IT SHOULD GIVE BACK)

describe('Step 1: isFirstLesson', () => {
  test('index 0 is the first lesson', () => {
    expect(isFirstLesson(0)).toBe(true)
  })
  test('index 1 is not the first lesson', () => {
    expect(isFirstLesson(1)).toBe(false)
  })
  test('index 5 is not the first lesson', () => {
    expect(isFirstLesson(5)).toBe(false)
  })
})

describe('Step 2: isLastLesson', () => {
  test('in a list of 3, index 2 is the last', () => {
    expect(isLastLesson(2, 3)).toBe(true)
  })
  test('in a list of 3, index 1 is not the last', () => {
    expect(isLastLesson(1, 3)).toBe(false)
  })
  test('in a list of 5, index 4 is the last', () => {
    expect(isLastLesson(4, 5)).toBe(true)
  })
  test('in a list of 1, index 0 is the last', () => {
    expect(isLastLesson(0, 1)).toBe(true)
  })
})

describe('Step 3: getPreviousIndex', () => {
  test('the lesson before index 2 is at index 1', () => {
    expect(getPreviousIndex(2)).toBe(1)
  })
  test('the lesson before index 1 is at index 0', () => {
    expect(getPreviousIndex(1)).toBe(0)
  })
  test('the first lesson has nothing before it', () => {
    expect(getPreviousIndex(0)).toBe(null)
  })
})

describe('Step 4: getNextIndex', () => {
  test('in a list of 3, the lesson after index 0 is at index 1', () => {
    expect(getNextIndex(0, 3)).toBe(1)
  })
  test('in a list of 3, the lesson after index 1 is at index 2', () => {
    expect(getNextIndex(1, 3)).toBe(2)
  })
  test('in a list of 3, the last lesson has nothing after it', () => {
    expect(getNextIndex(2, 3)).toBe(null)
  })
})

describe('Step 5: findPosition', () => {
  test('finds the first item', () => {
    expect(findPosition(['a', 'b', 'c'], 'a')).toBe(0)
  })
  test('finds a middle item', () => {
    expect(findPosition(['a', 'b', 'c'], 'b')).toBe(1)
  })
  test('finds the last item', () => {
    expect(findPosition(['a', 'b', 'c'], 'c')).toBe(2)
  })
  test('gives -1 when the item is not there', () => {
    expect(findPosition(['a', 'b', 'c'], 'zzz')).toBe(-1)
  })
  test('gives -1 for an empty list', () => {
    expect(findPosition([], 'a')).toBe(-1)
  })
})

describe('After Step 5: getAdjacentLessons (uses all your functions)', () => {
  const lessons = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]

  test('a middle lesson has a previous and a next lesson', () => {
    expect(getAdjacentLessons(lessons, 'b')).toEqual({ previous: { id: 'a' }, next: { id: 'c' } })
  })
  test('the first lesson has no previous lesson', () => {
    expect(getAdjacentLessons(lessons, 'a')).toEqual({ previous: null, next: { id: 'b' } })
  })
  test('the last lesson has no next lesson', () => {
    expect(getAdjacentLessons(lessons, 'c')).toEqual({ previous: { id: 'b' }, next: null })
  })
  test('an unknown id has neither', () => {
    expect(getAdjacentLessons(lessons, 'zzz')).toEqual({ previous: null, next: null })
  })
})
