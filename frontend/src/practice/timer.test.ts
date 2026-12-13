import { describe, expect, test } from 'vitest'
import { formatClock, leftoverSeconds, twoDigits, wholeMinutes } from './timer'

// How to read a test:
//   expect(WHAT YOUR FUNCTION GIVES BACK).toBe(WHAT IT SHOULD GIVE BACK)

describe('Step 11: wholeMinutes', () => {
  test('120 seconds is 2 minutes', () => {
    expect(wholeMinutes(120)).toBe(2)
  })
  test('125 seconds is still 2 whole minutes', () => {
    expect(wholeMinutes(125)).toBe(2)
  })
  test('59 seconds is 0 whole minutes', () => {
    expect(wholeMinutes(59)).toBe(0)
  })
  test('a full 90-minute exam', () => {
    expect(wholeMinutes(5400)).toBe(90)
  })
})

describe('Step 12: leftoverSeconds', () => {
  test('125 seconds has 5 left over', () => {
    expect(leftoverSeconds(125)).toBe(5)
  })
  test('120 seconds has nothing left over', () => {
    expect(leftoverSeconds(120)).toBe(0)
  })
  test('59 seconds is all left over', () => {
    expect(leftoverSeconds(59)).toBe(59)
  })
})

describe('Step 13: twoDigits', () => {
  test('5 becomes 05', () => {
    expect(twoDigits(5)).toBe('05')
  })
  test('42 stays 42', () => {
    expect(twoDigits(42)).toBe('42')
  })
  test('0 becomes 00', () => {
    expect(twoDigits(0)).toBe('00')
  })
})

describe('Step 14: formatClock', () => {
  test('125 seconds', () => {
    expect(formatClock(125)).toBe('2:05')
  })
  test('30 minutes', () => {
    expect(formatClock(1800)).toBe('30:00')
  })
  test('under a minute', () => {
    expect(formatClock(9)).toBe('0:09')
  })
  test('a full 90-minute exam', () => {
    expect(formatClock(5400)).toBe('90:00')
  })
})
