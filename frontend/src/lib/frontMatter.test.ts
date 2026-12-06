import { describe, expect, test } from 'vitest'
import { parseFrontMatter } from './frontMatter'

describe('parseFrontMatter', () => {
  test('splits the front matter from the body', () => {
    const text = '---\ntitle: RAM Types\n---\n# Hello'

    const result = parseFrontMatter(text)

    expect(result.data).toEqual({ title: 'RAM Types' })
    expect(result.body).toBe('# Hello')
  })

  test('reads several keys', () => {
    const text = '---\nid: core1-3-03\ntitle: RAM Types\n---\nBody'

    expect(parseFrontMatter(text).data).toEqual({ id: 'core1-3-03', title: 'RAM Types' })
  })

  test('turns unquoted numbers into numbers', () => {
    const text = '---\norder: 3\n---\nBody'

    expect(parseFrontMatter(text).data).toEqual({ order: 3 })
  })

  test('keeps quoted values as strings, without the quotes', () => {
    const text = '---\nobjective: "3.3"\n---\nBody'

    expect(parseFrontMatter(text).data).toEqual({ objective: '3.3' })
  })

  test('only splits on the first colon', () => {
    const text = '---\ntitle: Ports: The Basics\n---\nBody'

    expect(parseFrontMatter(text).data).toEqual({ title: 'Ports: The Basics' })
  })

  test('handles Windows line endings (\\r\\n)', () => {
    const text = '---\r\ntitle: RAM Types\r\norder: 3\r\n---\r\n# Hello'

    const result = parseFrontMatter(text)

    expect(result.data).toEqual({ title: 'RAM Types', order: 3 })
    expect(result.body).toBe('# Hello')
  })

  test('returns empty data and the whole text when there is no front matter', () => {
    const text = '# Just a lesson'

    expect(parseFrontMatter(text)).toEqual({ data: {}, body: '# Just a lesson' })
  })
})
