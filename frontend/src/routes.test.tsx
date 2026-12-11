import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { getQuiz } from './lib/content'
import { lessonQuestions } from './lib/quizQuestions'
import { routes } from './routes'
import { setServerDown, submitAttempt } from './test/fakeApi'

// A memory router pretends the browser is at the given URL.
function renderAt(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  render(<RouterProvider router={router} />)
}

// Records a perfect quiz attempt in the fake backend
async function passQuiz(lessonId: string) {
  const asked = lessonQuestions(getQuiz(lessonId)!)
  const answers = asked.map((a) => a.question.answer)
  await submitAttempt(
    'test-learner',
    lessonId,
    asked.map((a) => a.ref),
    answers,
  )
}

test('home page lists both exams and their domains', () => {
  renderAt('/')

  expect(screen.getByRole('heading', { name: /Core 1/ })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /Core 2/ })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /Networking/ })).toHaveAttribute(
    'href',
    '/core1/2-networking',
  )
})

test('unknown pages show "Page not found"', () => {
  renderAt('/nope/nothing/here/at-all')

  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
})

test('home page offers to start with the first lesson', async () => {
  renderAt('/')

  // Study order starts with Core 1, Domain 1
  const link = await screen.findByRole('link', { name: /Start learning/ })
  expect(link).toHaveAttribute('href', '/core1/1-mobile-devices/01-laptop-hardware')
})

test('after passing a lesson, home page shows progress and continues with the next one', async () => {
  await passQuiz('core1-1-01')
  renderAt('/')

  const link = await screen.findByRole('link', { name: /Continue where you left off/ })
  expect(link).toHaveAttribute('href', '/core1/1-mobile-devices/02-accessories-and-connections')
  expect(screen.getByRole('progressbar', { name: 'Mobile Devices progress' })).toHaveAttribute(
    'aria-valuenow',
    '1',
  )
})

test('domain page marks passed lessons as completed', async () => {
  await passQuiz('core1-2-01')
  renderAt('/core1/2-networking')

  expect(await screen.findByText(/Completed:/)).toBeInTheDocument()
})

test('shows a warning banner when the server is down', async () => {
  setServerDown(true)
  renderAt('/')

  expect(await screen.findByRole('alert')).toHaveTextContent('Progress unavailable')
})

test('domain page lists its lessons in order', () => {
  renderAt('/core1/2-networking')

  const links = screen.getAllByRole('link').map((link) => link.textContent)
  const lessonLinks = links.filter((text) => text?.includes('Objective'))
  expect(lessonLinks[0]).toContain('TCP, UDP, and Common Ports')
  expect(lessonLinks[1]).toContain('Wireless Networks')
  expect(lessonLinks[2]).toContain('Network Services')
})

test('lesson page shows the lesson with next/previous links', () => {
  renderAt('/core1/2-networking/02-wireless-networks')

  expect(screen.getByRole('heading', { level: 1, name: 'Wireless Networks' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /← TCP, UDP, and Common Ports/ })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /Network Services →/ })).toBeInTheDocument()
})
