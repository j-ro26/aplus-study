import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { routes } from '../routes'

// Tests run without real CSS, so these check the classes and attributes that control the menu.

function open(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  render(<RouterProvider router={router} />)
}

test('on phones the top bar links sit behind a Menu button', () => {
  open('/')
  const menu = screen.getByRole('button', { name: '☰ Menu' })
  expect(menu).toHaveAttribute('aria-expanded', 'false')
  expect(document.getElementById('site-menu')).toHaveClass('hidden')

  fireEvent.click(menu)
  expect(menu).toHaveAttribute('aria-expanded', 'true')
  expect(document.getElementById('site-menu')).toHaveClass('flex')

  // Going to another page closes the menu
  fireEvent.click(screen.getByRole('link', { name: 'Quiz history' }))
  expect(screen.getByRole('button', { name: '☰ Menu' })).toHaveAttribute('aria-expanded', 'false')
})
