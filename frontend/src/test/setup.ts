import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
// Adds extra test checks like expect(element).toBeInTheDocument()
import '@testing-library/jest-dom/vitest'

// Remove whatever the previous test rendered, so each test starts with an empty page
afterEach(() => {
  cleanup()
})
