import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, expect, test, vi } from 'vitest'
import { getExam } from '../lib/content'
import { domainPool } from '../lib/practiceExam'
import { routes } from '../routes'
import { getFakeAttempts } from '../test/fakeApi'

const core1 = getExam('core1')!
// Every question a Core 1 practice exam could ask, to find the one on screen by its prompt
const allQuestions = core1.domains.flatMap((d) => domainPool('core1', d.slug).map((q) => q.question))

function open(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  render(<RouterProvider router={router} />)
  return router
}

function chooseAnswer(correctly = true) {
  const prompt = screen.getByRole('group').querySelector('legend')!.textContent!
  const question = allQuestions.find((q) => q.prompt === prompt)!
  const choice = correctly ? question.answer : (question.answer + 1) % question.choices.length
  fireEvent.click(screen.getByLabelText(question.choices[choice]))
}

function answerEverything(count: number) {
  for (let i = 0; i < count; i++) {
    chooseAnswer()
    if (i < count - 1) fireEvent.click(screen.getByRole('button', { name: 'Next →' }))
  }
}

afterEach(() => {
  vi.useRealTimers()
})

test('the home page links to each practice exam', () => {
  open('/')
  expect(screen.getByRole('link', { name: /Core 1 practice exam/ })).toHaveAttribute('href', '/core1/practice')
  expect(screen.getByRole('link', { name: /Core 2 practice exam/ })).toHaveAttribute('href', '/core2/practice')
})

test('the start page offers both lengths and explains scoring', () => {
  open('/core2/practice')
  expect(screen.getByRole('heading', { name: 'Core 2 practice exam' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /Quick practice/ })).toHaveAttribute('href', '/core2/practice/quick')
  expect(screen.getByRole('link', { name: /Full practice exam/ })).toHaveAttribute('href', '/core2/practice/full')
  expect(screen.getByText(/you need 700 to pass/)).toBeInTheDocument()
})

test('an unknown length shows "not found"', () => {
  open('/core1/practice/huge')
  expect(screen.getByText(/not found/i)).toBeInTheDocument()
})

test('the exam shows no feedback, then grades everything at the end', async () => {
  open('/core1/practice/quick')
  expect(screen.getByText('Question 1 of 30')).toBeInTheDocument()
  expect(screen.getByRole('timer')).toHaveTextContent('30:00')

  answerEverything(30)
  expect(screen.queryByText('Correct!')).toBeNull() // no feedback during the exam
  fireEvent.click(screen.getByRole('button', { name: 'Finish exam' }))
  expect(screen.getByRole('alertdialog', { name: 'Submit your exam?' })).toHaveTextContent(
    "You've answered 30 of 30 questions.",
  )
  fireEvent.click(screen.getByRole('button', { name: 'Submit exam' }))

  expect(await screen.findByText('100%')).toBeInTheDocument()
  expect(screen.getByText(/Passed!/)).toBeInTheDocument()
  const table = screen.getAllByRole('table')[0]
  expect(within(table).getByRole('link', { name: '2.0 Networking' })).toBeInTheDocument()
  expect(within(table).getByText('7 of 7')).toBeInTheDocument() // Networking's share of 30
  expect(getFakeAttempts()).toEqual([{ quizId: 'core1-practice-quick', percent: 100, passed: true }])
})

test('you can go back, change an answer, and flag questions', () => {
  open('/core1/practice/quick')
  chooseAnswer()
  const flag = screen.getByRole('button', { name: 'Flag for review' })
  expect(flag).toHaveAttribute('aria-pressed', 'false')
  fireEvent.click(flag)
  expect(flag).toHaveAttribute('aria-pressed', 'true')
  expect(flag).toHaveTextContent('⚑ Flagged')

  fireEvent.click(screen.getByRole('button', { name: 'Question 5' }))
  expect(screen.getByText('Question 5 of 30')).toBeInTheDocument()
  // The navigator remembers question 1 as answered and flagged
  expect(screen.getByRole('button', { name: 'Question 1, answered, flagged' })).toBeInTheDocument()
  expect(screen.getByText('Answered 1 of 30')).toBeInTheDocument()
})

test('finishing early warns about unanswered questions, which count as wrong', async () => {
  open('/core1/practice/quick')
  fireEvent.click(screen.getByRole('button', { name: 'Finish exam early' }))
  expect(screen.getByRole('alertdialog')).toHaveTextContent('30 unanswered will count as wrong.')
  fireEvent.click(screen.getByRole('button', { name: 'Submit exam' }))

  expect(await screen.findByText('0%')).toBeInTheDocument()
  expect(screen.getByText(/Not yet/)).toBeInTheDocument()
})

test('the exam is submitted automatically when time runs out', async () => {
  vi.useFakeTimers() // lets the test move the clock forward instead of waiting 30 minutes
  open('/core1/practice/quick')
  chooseAnswer()

  await act(async () => {
    vi.advanceTimersByTime(29 * 60 * 1000)
  })
  expect(screen.getByRole('timer')).toHaveTextContent('1:00')

  await act(async () => {
    vi.advanceTimersByTime(61 * 1000)
  })
  expect(screen.getByText(/Time's up!/)).toBeInTheDocument()
  expect(getFakeAttempts()).toEqual([{ quizId: 'core1-practice-quick', percent: 3, passed: false }])
})

test('leaving mid-exam asks first', () => {
  const router = open('/core1/practice/quick')
  fireEvent.click(screen.getByRole('link', { name: /A\+ Study/ }))

  expect(screen.getByRole('alertdialog', { name: 'Leave the exam?' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Stay in the exam' }))
  expect(router.state.location.pathname).toBe('/core1/practice/quick')
  expect(screen.getByText('Question 1 of 30')).toBeInTheDocument()
})
