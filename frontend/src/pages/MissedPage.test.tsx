import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { findQuestion, getQuiz } from '../lib/content'
import { routes } from '../routes'
import { getFakeAttempts, submitAttempt } from '../test/fakeApi'

const quiz = getQuiz('core1-2-01')!
const refs = quiz.questions.map((q) => `core1-2-01:${q.id}`)

function open(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  render(<RouterProvider router={router} />)
}

// Saves a lesson quiz where the first `wrong` questions were answered wrong (skipped)
async function missFirst(wrong: number) {
  const answers = quiz.questions.map((q, i) => (i < wrong ? null : q.answer))
  await submitAttempt('learner', 'core1-2-01', refs, answers)
}

function answerShownQuestionRight() {
  const prompt = screen.getByRole('group').querySelector('legend')!.textContent!
  const question = refs.map((ref) => findQuestion(ref)!).find((q) => q.prompt === prompt)!
  fireEvent.click(screen.getByLabelText(question.choices[question.answer]))
  fireEvent.click(screen.getByRole('button', { name: 'Check answer' }))
  fireEvent.click(screen.getByRole('button', { name: /Next question|See results/ }))
}

test('the header links to missed questions', () => {
  open('/')
  expect(screen.getByRole('link', { name: 'Missed questions' })).toHaveAttribute('href', '/missed')
})

test('with nothing missed, the page says so', async () => {
  open('/missed')
  expect(await screen.findByText(/Nothing to review right now/)).toBeInTheDocument()
})

test('missed questions are listed by exam', async () => {
  await missFirst(3)
  open('/missed')
  expect(await screen.findByText(/missed questions\./)).toHaveTextContent('You have 3 missed questions.')
  expect(screen.getByText('· 3 missed')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Practice Core 2' })).toBeNull()
})

test('answering a missed question right takes it off the list', async () => {
  await missFirst(2)
  open('/missed')
  fireEvent.click(await screen.findByRole('button', { name: 'Practice Core 1' }))

  expect(screen.getByText('Question 1 of 2')).toBeInTheDocument()
  answerShownQuestionRight()
  answerShownQuestionRight()

  expect(await screen.findByText('100%')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Retry quiz' })).toBeNull()
  expect(getFakeAttempts().at(-1)).toEqual({ quizId: 'missed-review', percent: 100, passed: true })

  fireEvent.click(screen.getByRole('button', { name: 'Back to my missed questions' }))
  expect(await screen.findByText(/Nothing to review right now/)).toBeInTheDocument()
})
