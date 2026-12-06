import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
// Adds extra test checks like expect(element).toBeInTheDocument()
import '@testing-library/jest-dom/vitest'
import { resetFakeApi } from './fakeApi'

// Every test talks to the in-memory fake backend instead of the real one
vi.mock('../lib/api', () => import('./fakeApi'))

afterEach(() => {
  // Remove whatever the previous test rendered, so each test starts with an empty page
  cleanup()
  resetFakeApi()
  localStorage.clear()
})
