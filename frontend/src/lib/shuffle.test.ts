import { describe, expect, test } from 'vitest'
import { shuffledIndexes } from './shuffle'

describe('shuffledIndexes', () => {
  test('contains every index exactly once', () => {
    const result = shuffledIndexes(6)
    expect([...result].sort()).toEqual([0, 1, 2, 3, 4, 5])
  })

  test('actually changes the order', () => {
    // With a fixed "random" of 0, every swap picks index 0, giving a predictable non-identity order
    expect(shuffledIndexes(4, () => 0)).toEqual([1, 2, 3, 0])
  })

  test('puts the correct answer in every position over many shuffles', () => {
    const positionsSeen = new Set<number>()
    for (let i = 0; i < 200; i++) {
      positionsSeen.add(shuffledIndexes(4).indexOf(0))
    }
    expect(positionsSeen).toEqual(new Set([0, 1, 2, 3]))
  })
})
