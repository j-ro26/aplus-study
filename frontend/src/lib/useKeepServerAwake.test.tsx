import { render } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { getPingCount } from '../test/fakeApi'
import { PING_EVERY_MS, useKeepServerAwake } from './useKeepServerAwake'

function Page() {
  useKeepServerAwake()
  return null
}

// jsdom reports the tab as 'visible'; tests switch it to 'hidden' to act like a background tab
function setVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', { value: state, configurable: true })
}

afterEach(() => {
  vi.useRealTimers()
  setVisibility('visible')
})

test('pings the server every 10 minutes while the page is on screen', () => {
  vi.useFakeTimers()
  const { unmount } = render(<Page />)
  expect(getPingCount()).toBe(0)

  vi.advanceTimersByTime(PING_EVERY_MS)
  expect(getPingCount()).toBe(1)
  vi.advanceTimersByTime(PING_EVERY_MS)
  expect(getPingCount()).toBe(2)

  // After leaving the page, the timer stops
  unmount()
  vi.advanceTimersByTime(PING_EVERY_MS)
  expect(getPingCount()).toBe(2)
})

test('skips background tabs, and pings when you come back', () => {
  vi.useFakeTimers()
  render(<Page />)

  setVisibility('hidden')
  vi.advanceTimersByTime(PING_EVERY_MS)
  expect(getPingCount()).toBe(0)

  setVisibility('visible')
  document.dispatchEvent(new Event('visibilitychange'))
  expect(getPingCount()).toBe(1)
})
