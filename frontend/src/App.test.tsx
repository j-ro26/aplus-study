import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import App from './App'

test('home page shows the title', () => {
  // MemoryRouter is a router for tests: it pretends the browser is at "/"
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  )
  expect(screen.getByRole('heading', { name: 'Hello A+' })).toBeInTheDocument()
})
