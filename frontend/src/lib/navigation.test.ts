import { describe, expect, test } from 'vitest'
import { getAdjacentLessons } from './navigation'

const lessons = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]

describe('getAdjacentLessons', () => {
  test('a middle lesson has both a previous and a next lesson', () => {
    expect(getAdjacentLessons(lessons, 'b')).toEqual({ previous: { id: 'a' }, next: { id: 'c' } })
  })

  test('the first lesson has no previous lesson', () => {
    expect(getAdjacentLessons(lessons, 'a')).toEqual({ previous: null, next: { id: 'b' } })
  })

  test('the last lesson has no next lesson', () => {
    expect(getAdjacentLessons(lessons, 'c')).toEqual({ previous: { id: 'b' }, next: null })
  })

  test('a single lesson has neither', () => {
    expect(getAdjacentLessons([{ id: 'only' }], 'only')).toEqual({ previous: null, next: null })
  })

  test('an unknown id has neither', () => {
    expect(getAdjacentLessons(lessons, 'zzz')).toEqual({ previous: null, next: null })
  })
})
