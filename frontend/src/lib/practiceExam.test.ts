import { describe, expect, test } from 'vitest'
import { describeQuiz, getExam } from './content'
import { formatTime } from './formatTime'
import { breakdownByDomain, domainPool, pickPracticeQuestions, splitByWeight } from './practiceExam'
import { parsePracticeExamId, practiceExamId } from './practiceExamIds'

const core1 = getExam('core1')!
const core2 = getExam('core2')!

describe('splitByWeight', () => {
  // The same cases as the backend's test_split_by_weight, so the two always agree
  test.each([
    [10, [50, 30, 20], [5, 3, 2]],
    [30, [13, 23, 25, 11, 28], [4, 7, 8, 3, 8]],
    [90, [13, 23, 25, 11, 28], [12, 21, 22, 10, 25]],
    [30, [28, 28, 23, 21], [9, 8, 7, 6]],
    [90, [28, 28, 23, 21], [25, 25, 21, 19]],
  ])('splitByWeight(%i, %j) → %j', (total, weights, expected) => {
    expect(splitByWeight(total, weights)).toEqual(expected)
  })
})

describe('pickPracticeQuestions', () => {
  test.each([
    [core1, 'quick', 30],
    [core1, 'full', 90],
    [core2, 'quick', 30],
    [core2, 'full', 90],
  ] as const)('%s %s exam has %i different questions', (exam, length, size) => {
    const asked = pickPracticeQuestions(exam, length)
    expect(asked).toHaveLength(size)
    expect(new Set(asked.map((q) => q.ref)).size).toBe(size)
  })

  test('each domain gets its weighted share', () => {
    const asked = pickPracticeQuestions(core1, 'full')
    const counts = core1.domains.map((domain) => {
      const pool = new Set(domainPool('core1', domain.slug).map((q) => q.ref))
      return asked.filter((q) => pool.has(q.ref)).length
    })
    expect(counts).toEqual([12, 21, 22, 10, 25])
  })

  test("a domain's pool has its lesson and review questions, and only those", () => {
    const refs = domainPool('core2', '4-operational-procedures').map((q) => q.ref)
    expect(refs).toContain('core2-4-01:q1')
    expect(refs).toContain('core2-4-review:q1')
    expect(refs.every((ref) => ref.startsWith('core2-4-'))).toBe(true)
  })
})

test('practice exam ids', () => {
  expect(practiceExamId('core1', 'full')).toBe('core1-practice-full')
  expect(parsePracticeExamId('core2-practice-quick')).toEqual({ examId: 'core2', length: 'quick' })
  expect(parsePracticeExamId('core1-2-review')).toBeNull()
  expect(parsePracticeExamId('core1-practice-huge')).toBeNull()
  expect(describeQuiz('core1-practice-full')).toEqual({
    title: 'Core 1 full practice exam',
    url: '/core1/practice',
  })
})

test('breakdownByDomain counts each domain in exam order', () => {
  const [lessonQ, reviewQ] = [
    domainPool('core1', '2-networking')[0],
    domainPool('core1', '1-mobile-devices').at(-1)!,
  ]
  const scores = breakdownByDomain('core1', [
    { ...lessonQ, chosen: lessonQ.question.answer }, // right
    { ...reviewQ, chosen: null }, // unanswered
  ])
  expect(scores.map((s) => [s.domain.number, s.correct, s.total])).toEqual([
    ['1.0', 0, 1],
    ['2.0', 1, 1],
  ])
})

test('formatTime', () => {
  expect(formatTime(125)).toBe('2:05')
  expect(formatTime(5400)).toBe('90:00')
  expect(formatTime(59.2)).toBe('1:00') // part-seconds round up, so it doesn't show 0:00 too early
  expect(formatTime(-3)).toBe('0:00')
})
