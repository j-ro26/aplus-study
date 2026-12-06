import type { FrontMatter } from '../types/content'

// Splits a lesson file into its front matter (the "key: value" lines between the --- lines) and its body.
// Quoted values stay text ("2.1" → '2.1'); unquoted numbers become numbers (3 → 3).
// (Your step-by-step version of this lives in src/practice/frontMatter.ts.)
export function parseFrontMatter(text: string): FrontMatter {
  // Windows ends lines with "\r\n", other systems with "\n". Make them all "\n", then split into lines.
  const lines = text.replace(/\r\n/g, '\n').split('\n')

  // No front matter? Then the whole file is the body.
  if (lines[0] !== '---') {
    return { data: {}, body: text }
  }
  const end = lines.indexOf('---', 1) // the closing --- (search starts at line 1)
  if (end === -1) {
    return { data: {}, body: text }
  }

  const data: Record<string, string | number> = {}
  for (const line of lines.slice(1, end)) {
    const colon = line.indexOf(':')
    if (colon === -1) continue

    const key = line.slice(0, colon).trim()
    const value = line.slice(colon + 1).trim()
    data[key] = parseValue(value)
  }

  const body = lines.slice(end + 1).join('\n')
  return { data, body }
}

function parseValue(value: string): string | number {
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1)
  }
  const asNumber = Number(value)
  if (value === '' || Number.isNaN(asNumber)) {
    return value
  }
  return asNumber
}
