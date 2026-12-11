import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, expect, test } from 'vitest'
import { getQuiz } from '../lib/content'
import { routes } from '../routes'
import { getFakeAttempts, setServerDown } from '../test/fakeApi'

const QUIZ_URL = '/core1/2-networking/01-tcp-udp-ports/quiz'
const LESSON_ID = 'core1-2-01'
const quiz = getQuiz(LESSON_ID)!

beforeEach(() => {
  const router = createMemoryRouter(routes, { initialEntries: [QUIZ_URL] })
  render(<RouterProvider router={router} />)
})

// Picks a choice by its text and presses "Check answer"
function answer(choiceText: string) {
  fireEvent.click(screen.getByLabelText(choiceText))
  fireEvent.click(screen.getByRole('button', { name: 'Check answer' }))
}

function next() {
  fireEvent.click(screen.getByRole('button', { name: /Next question|See results/ }))
}

function answerAll(correct: boolean) {
  for (const question of quiz.questions) {
    const choice = correct
      ? question.choices[question.answer]
      : question.choices.find((_, i) => i !== question.answer)!
    answer(choice)
    next()
  }
}

test('"Check answer" is disabled until a choice is picked', () => {
  expect(screen.getByRole('button', { name: 'Check answer' })).toBeDisabled()
})

test('shows feedback and the explanation after checking', () => {
  const first = quiz.questions[0]
  answer(first.choices[first.answer])

  expect(screen.getByRole('status')).toHaveTextContent('Correct!')
  expect(screen.getByRole('status')).toHaveTextContent(first.explanation)
})

test('a wrong answer says "Not quite"', () => {
  const first = quiz.questions[0]
  answer(first.choices.find((_, i) => i !== first.answer)!)

  expect(screen.getByRole('status')).toHaveTextContent('Not quite.')
})

test('answering everything correctly passes, and the attempt is sent to the server', async () => {
  answerAll(true)

  // findBy... waits for the server's answer to arrive
  expect(await screen.findByText('100%')).toBeInTheDocument()
  expect(screen.getByText(/Passed!/)).toBeInTheDocument()
  expect(getFakeAttempts()).toEqual([{ quizId: LESSON_ID, percent: 100, passed: true }])
})

test('getting everything wrong fails, and retry starts over', async () => {
  answerAll(false)

  expect(await screen.findByText('0%')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Retry quiz' }))
  expect(screen.getByText(`Question 1 of ${quiz.questions.length}`)).toBeInTheDocument()
})

test('the results link to a saved copy of the quiz', async () => {
  answerAll(true)

  const link = await screen.findByRole('link', { name: 'Review answers / save as PDF' })
  expect(link).toHaveAttribute('href', '/history/1')
})

test('if the server is down, shows an error with a working "Try again"', async () => {
  setServerDown(true)
  answerAll(true)

  expect(await screen.findByText("Couldn't save your result.")).toBeInTheDocument()

  setServerDown(false)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByText('100%')).toBeInTheDocument()
})
