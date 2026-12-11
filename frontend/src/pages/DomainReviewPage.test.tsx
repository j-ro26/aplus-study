import { fireEvent, render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { findQuestion, getDomainReview } from '../lib/content'
import { routes } from '../routes'
import { getFakeAttempts } from '../test/fakeApi'

const review = getDomainReview('core1', '2-networking')!
const TOTAL = review.questions.length + review.fromLessons

function open(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  render(<RouterProvider router={router} />)
}

// The review asks questions in a random order, so find the shown question by its prompt text,
// then click its correct answer (or a wrong one).
function answerCurrentQuestion(correctly = true) {
  const prompt = screen.getByRole('group').querySelector('legend')!.textContent!
  const question = [...review.questions, ...allLessonQuestions()].find((q) => q.prompt === prompt)!
  const choice = correctly ? question.answer : (question.answer + 1) % question.choices.length
  fireEvent.click(screen.getByLabelText(question.choices[choice]))
  fireEvent.click(screen.getByRole('button', { name: 'Check answer' }))
  fireEvent.click(screen.getByRole('button', { name: /Next question|See results/ }))
}

function allLessonQuestions() {
  const questions = []
  for (let lesson = 1; lesson <= 20; lesson++) {
    for (let q = 1; q <= 20; q++) {
      const found = findQuestion(`core1-2-${String(lesson).padStart(2, '0')}:q${q}`)
      if (found) questions.push(found)
    }
  }
  return questions
}

test('the domain page links to the domain review', () => {
  open('/core1/2-networking')

  expect(screen.getByRole('heading', { name: 'Take Domain Review' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: review.title })).toHaveAttribute(
    'href',
    '/core1/2-networking/review',
  )
})

test('the review asks its own questions plus lesson questions', () => {
  open('/core1/2-networking/review')

  expect(screen.getByRole('heading', { name: review.title })).toBeInTheDocument()
  expect(screen.getByText(`Question 1 of ${TOTAL}`)).toBeInTheDocument()
})

test('passing the review saves it and points to the next domain', async () => {
  open('/core1/2-networking/review')
  for (let i = 0; i < TOTAL; i++) answerCurrentQuestion()

  expect(await screen.findByText('100%')).toBeInTheDocument()
  expect(screen.getByText(/ready to move on/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /Next domain: Hardware/ })).toBeInTheDocument()
  expect(getFakeAttempts()).toEqual([{ quizId: review.id, percent: 100, passed: true }])
})

// Every real domain has a review now, so this uses a domain that doesn't exist.
// (The page shows "not found" both for unknown domains and for domains without a review.)
test('an unknown domain shows "not found" at /review', () => {
  open('/core2/9-not-a-domain/review')

  expect(screen.getByText(/not found/i)).toBeInTheDocument()
})

test('the results break the score down by lesson', async () => {
  open('/core1/2-networking/review')
  for (let i = 0; i < TOTAL; i++) answerCurrentQuestion(false)

  expect(await screen.findByText('0%')).toBeInTheDocument()
  const table = screen.getByRole('table')
  // Review questions always cover the ports lesson, so it's always in the table
  expect(within(table).getByRole('link', { name: 'TCP, UDP, and Common Ports' })).toHaveAttribute(
    'href',
    '/core1/2-networking/01-tcp-udp-ports',
  )
  expect(within(table).queryByText('✓ Good')).toBeNull()
  expect(within(table).getAllByText('Needs review').length).toBeGreaterThan(0)
})
