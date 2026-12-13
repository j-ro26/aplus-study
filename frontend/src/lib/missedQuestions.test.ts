import { expect, test } from 'vitest'
import { countMissedByExam, examOf, pickMissedQuestions } from './missedQuestions'

// 15 Core 1 Networking questions + 10 Core 2 Operational Procedures questions
const core1Refs = Array.from({ length: 15 }, (_, i) => `core1-2-${String(Math.floor(i / 12) + 1).padStart(2, '0')}:q${(i % 12) + 1}`)
const core2Refs = Array.from({ length: 10 }, (_, i) => `core2-4-10:q${i + 1}`)

test('examOf reads the exam from a ref', () => {
  expect(examOf('core1-2-03:q4')).toBe('core1')
  expect(examOf('core2-4-review:q1')).toBe('core2')
})

test('countMissedByExam counts each exam and skips exams with none', () => {
  expect(countMissedByExam([...core1Refs, ...core2Refs])).toEqual([
    { examId: 'core1', title: 'Core 1', count: 15 },
    { examId: 'core2', title: 'Core 2', count: 10 },
  ])
  expect(countMissedByExam(core2Refs)).toEqual([{ examId: 'core2', title: 'Core 2', count: 10 }])
})

test('a round asks at most 20 questions, with no repeats', () => {
  const asked = pickMissedQuestions([...core1Refs, ...core2Refs], null)
  expect(asked).toHaveLength(20)
  expect(new Set(asked.map((q) => q.ref)).size).toBe(20)
})

test('a round can stick to one exam', () => {
  const asked = pickMissedQuestions([...core1Refs, ...core2Refs], 'core2')
  expect(asked).toHaveLength(10)
  expect(asked.every((q) => q.ref.startsWith('core2-'))).toBe(true)
})

test('questions no longer in the content are skipped', () => {
  expect(pickMissedQuestions(['core1-2-01:q999', 'core1-2-01:q1'], null).map((q) => q.ref)).toEqual([
    'core1-2-01:q1',
  ])
})
