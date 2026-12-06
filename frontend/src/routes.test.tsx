import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { routes } from './routes'

// A memory router pretends the browser is at the given URL.
function renderAt(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  render(<RouterProvider router={router} />)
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

// The tests below need your parseFrontMatter and getAdjacentLessons to work.

test('domain page lists its lessons in order', () => {
  renderAt('/core1/2-networking')

  const links = screen.getAllByRole('link').map((link) => link.textContent)
  const lessonLinks = links.filter((text) => text?.includes('Objective'))
  expect(lessonLinks[0]).toContain('TCP, UDP, and Common Ports')
  expect(lessonLinks[1]).toContain('Networking Hardware')
})

test('lesson page shows the lesson with next/previous links', () => {
  renderAt('/core1/2-networking/02-networking-hardware')

  expect(screen.getByRole('heading', { level: 1, name: 'Networking Hardware' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /← TCP, UDP, and Common Ports/ })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /Wireless Standards and Protocols →/ })).toBeInTheDocument()
})
