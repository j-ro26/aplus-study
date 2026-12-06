import { describe, expect, test } from 'vitest'
import { parseFrontMatter } from './frontMatter'

describe('parseFrontMatter', () => {
  test('splits a lesson file into data and body', () => {
    const text = '---\nid: core1-3-03\ntitle: RAM Types\nobjective: "3.3"\norder: 3\n---\n# Hello'

    expect(parseFrontMatter(text)).toEqual({
      data: { id: 'core1-3-03', title: 'RAM Types', objective: '3.3', order: 3 },
      body: '# Hello',
    })
  })
  test('only splits on the first colon', () => {
    const text = '---\ntitle: Ports: The Basics\n---\nBody'

    expect(parseFrontMatter(text).data).toEqual({ title: 'Ports: The Basics' })
  })
  test('handles Windows line endings', () => {
    const text = '---\r\ntitle: RAM Types\r\n---\r\n# Hello'

    expect(parseFrontMatter(text)).toEqual({ data: { title: 'RAM Types' }, body: '# Hello' })
  })
  test('a file with no front matter is all body', () => {
    expect(parseFrontMatter('# Just a lesson')).toEqual({ data: {}, body: '# Just a lesson' })
  })
})
