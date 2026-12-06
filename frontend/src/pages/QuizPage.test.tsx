import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, expect, test } from 'vitest'
import { getQuiz } from '../lib/content'
import { isLessonComplete, resetProgress } from '../lib/progressStore'
import { routes } from '../routes'

const QUIZ_URL = '/core1/2-networking/01-tcp-udp-ports/quiz'
const LESSON_ID = 'core1-2-01'
const quiz = getQuiz(LESSON_ID)!

beforeEach(() => {
  resetProgress()
  const router = createMemoryRouter(routes, { initialEntries: [QUIZ_URL] })
  render(<RouterProvider router={router} />)
})

// Picks a choice by its text, presses "Check answer", then moves on
function answer(choiceText: string) {
  fireEvent.click(screen.getByLabelText(choiceText))
  fireEvent.click(screen.getByRole('button', { name: 'Check answer' }))
}

function next() {
  fireEvent.click(screen.getByRole('button', { name: /Next question|See results/ }))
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
  const wrongChoice = first.choices.find((_, i) => i !== first.answer)!
  answer(wrongChoice)

  expect(screen.getByRole('status')).toHaveTextContent('Not quite.')
})

test('answering everything correctly passes and completes the lesson', () => {
  for (const question of quiz.questions) {
    answer(question.choices[question.answer])
    next()
  }

  expect(screen.getByText('100%')).toBeInTheDocument()
  expect(screen.getByText(/Passed!/)).toBeInTheDocument()
  expect(isLessonComplete(LESSON_ID)).toBe(true)
})

test('getting everything wrong fails, and retry starts over', () => {
  for (const question of quiz.questions) {
    answer(question.choices.find((_, i) => i !== question.answer)!)
    next()
  }

  expect(screen.getByText('0%')).toBeInTheDocument()
  expect(isLessonComplete(LESSON_ID)).toBe(false)

  fireEvent.click(screen.getByRole('button', { name: 'Retry quiz' }))
  expect(screen.getByText(`Question 1 of ${quiz.questions.length}`)).toBeInTheDocument()
})
