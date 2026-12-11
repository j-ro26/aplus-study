import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test, vi } from 'vitest'
import { getQuiz } from '../lib/content'
import { lessonQuestions } from '../lib/quizQuestions'
import { routes } from '../routes'
import { setServerDown, submitAttempt } from '../test/fakeApi'

const quiz = getQuiz('core1-2-01')!
const refs = lessonQuestions(quiz).map((q) => q.ref)

function open(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  render(<RouterProvider router={router} />)
}

// Saves a finished attempt in the fake server: first question wrong, the rest right
async function saveAttempt() {
  const first = quiz.questions[0]
  const answers = quiz.questions.map((q) => q.answer)
  answers[0] = (first.answer + 1) % first.choices.length
  await submitAttempt('learner', quiz.lessonId, refs, answers)
}

test('with no quizzes yet, says so', async () => {
  open('/history')

  expect(await screen.findByText(/No quizzes yet/)).toBeInTheDocument()
})

test('lists finished quizzes with their scores', async () => {
  await saveAttempt()
  open('/history')

  const link = await screen.findByRole('link', { name: /TCP, UDP, and Common Ports quiz/ })
  expect(link).toHaveAttribute('href', '/history/1')
  // One wrong answer, so the score depends on how many questions the quiz has (e.g. 11 of 12 = 92%)
  const percent = Math.round(((refs.length - 1) / refs.length) * 100)
  expect(link).toHaveTextContent(`${percent}% passed`)
})

test('a saved quiz shows each question, the answers, and explanations', async () => {
  await saveAttempt()
  open('/history/1')

  const first = quiz.questions[0]
  expect(await screen.findByText(`1. ${first.prompt}`)).toBeInTheDocument()
  expect(screen.getByText('✗ Incorrect')).toBeInTheDocument()
  expect(screen.getAllByText('✓ Correct')).toHaveLength(quiz.questions.length - 1)
  expect(screen.getAllByText('(your answer)')).toHaveLength(quiz.questions.length)
  expect(screen.getByText(first.explanation)).toBeInTheDocument()
})

test('"Save as PDF / Print" opens the print window', async () => {
  await saveAttempt()
  const print = vi.spyOn(window, 'print').mockImplementation(() => {})
  open('/history/1')

  fireEvent.click(await screen.findByRole('button', { name: 'Save as PDF / Print' }))
  expect(print).toHaveBeenCalled()
  print.mockRestore()
})

test('shows an error if the server is down', async () => {
  setServerDown(true)
  open('/history')

  expect(await screen.findByText(/Couldn't load your history/)).toBeInTheDocument()
})
