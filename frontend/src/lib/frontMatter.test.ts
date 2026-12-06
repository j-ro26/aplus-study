import { describe, expect, test } from 'vitest'
import { getKey, getValue, isQuoted, parseFrontMatter, parseValue, removeQuotes } from './frontMatter'

// How to read a test:
//   expect(WHAT YOUR FUNCTION GIVES BACK).toBe(WHAT IT SHOULD GIVE BACK)

describe('Step 6: isQuoted', () => {
  test('text in double quotes is quoted', () => {
    expect(isQuoted('"2.1"')).toBe(true)
  })
  test('plain text is not quoted', () => {
    expect(isQuoted('RAM Types')).toBe(false)
  })
  test('a quote only at the start is not quoted', () => {
    expect(isQuoted('"oops')).toBe(false)
  })
  test('a quote only at the end is not quoted', () => {
    expect(isQuoted('oops"')).toBe(false)
  })
})

describe('Step 7: removeQuotes', () => {
  test('removes surrounding quotes', () => {
    expect(removeQuotes('"2.1"')).toBe('2.1')
  })
  test('leaves plain text alone', () => {
    expect(removeQuotes('RAM Types')).toBe('RAM Types')
  })
})

describe('Step 8: parseValue', () => {
  test('quoted text becomes text without quotes', () => {
    expect(parseValue('"2.1"')).toBe('2.1')
  })
  test('a number becomes a real number', () => {
    expect(parseValue('3')).toBe(3)
  })
  test('plain text stays text', () => {
    expect(parseValue('RAM Types')).toBe('RAM Types')
  })
  test('an id with numbers in it stays text', () => {
    expect(parseValue('core1-2-01')).toBe('core1-2-01')
  })
})

describe('Step 9: getKey', () => {
  test('gets the part before the colon', () => {
    expect(getKey('title: RAM Types')).toBe('title')
  })
  test('works for other keys', () => {
    expect(getKey('order: 3')).toBe('order')
  })
  test('removes extra spaces', () => {
    expect(getKey('  title  : RAM Types')).toBe('title')
  })
})

describe('Step 10: getValue', () => {
  test('gets the part after the colon, without spaces', () => {
    expect(getValue('title: RAM Types')).toBe('RAM Types')
  })
  test('only splits on the first colon', () => {
    expect(getValue('title: Ports: The Basics')).toBe('Ports: The Basics')
  })
  test('keeps quotes (removing them is parseValue’s job)', () => {
    expect(getValue('objective: "2.1"')).toBe('"2.1"')
  })
})

describe('After Step 10: parseFrontMatter (uses all your functions)', () => {
  test('splits a lesson file into data and body', () => {
    const text = '---\nid: core1-3-03\ntitle: RAM Types\nobjective: "3.3"\norder: 3\n---\n# Hello'

    expect(parseFrontMatter(text)).toEqual({
      data: { id: 'core1-3-03', title: 'RAM Types', objective: '3.3', order: 3 },
      body: '# Hello',
    })
  })
  test('handles Windows line endings', () => {
    const text = '---\r\ntitle: RAM Types\r\n---\r\n# Hello'

    expect(parseFrontMatter(text)).toEqual({ data: { title: 'RAM Types' }, body: '# Hello' })
  })
  test('a file with no front matter is all body', () => {
    expect(parseFrontMatter('# Just a lesson')).toEqual({ data: {}, body: '# Just a lesson' })
  })
})
