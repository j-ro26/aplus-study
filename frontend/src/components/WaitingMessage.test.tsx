import { act, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import WaitingMessage, { SLOW_AFTER_MS } from './WaitingMessage'

afterEach(() => {
  vi.useRealTimers()
})

test('explains a slow wait after a few seconds', () => {
  vi.useFakeTimers() // lets the test move the clock forward instantly
  render(<WaitingMessage text="Grading your quiz…" />)
  expect(screen.getByText('Grading your quiz…')).toBeInTheDocument()
  expect(screen.queryByText(/waking up/)).not.toBeInTheDocument()

  act(() => vi.advanceTimersByTime(SLOW_AFTER_MS))
  expect(screen.getByText(/waking up/)).toBeInTheDocument()
})
