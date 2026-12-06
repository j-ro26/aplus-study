import type { FrontMatter } from '../types/content'

/**
 * TODO(you): Split a lesson file into its front matter (data) and its body.
 *
 * A lesson file looks like this:
 *
 *   ---
 *   id: core1-2-01
 *   title: TCP, UDP, and Common Ports
 *   objective: "2.1"
 *   order: 1
 *   ---
 *   When two devices talk...
 *
 * parseFrontMatter should return:
 *   {
 *     data: { id: 'core1-2-01', title: 'TCP, UDP, and Common Ports', objective: '2.1', order: 1 },
 *     body: 'When two devices talk...',
 *   }
 *
 * Rules (each one has a test in frontMatter.test.ts):
 *   - The front matter is the lines between the first "---" line and the next "---" line.
 *   - Each line is "key: value". Split on the FIRST colon only — titles can contain colons.
 *   - Trim spaces from keys and values.
 *   - Value in double quotes → a string without the quotes ("2.1" → '2.1').
 *   - Unquoted value that is a number → a number ("1" → 1).
 *   - Anything else → a string.
 *   - The body is everything after the closing "---" line.
 *   - Windows files end lines with "\r\n" instead of "\n" — handle both.
 *   - No front matter (text doesn't start with "---")? Return { data: {}, body: text }.
 *
 * Hints:
 *   1. Normalize line endings first, then split the text into an array of lines.
 *      Look up: String.prototype.replace, String.prototype.split
 *   2. Find where the closing "---" is. Look up: Array.prototype.indexOf (it takes a start position!)
 *   3. For each line, find the colon with indexOf(':') and use slice() on either side of it.
 *      Number(value) gives NaN when value isn't a number — Number.isNaN() checks for that.
 *
 * Check your work:  npm test -- frontMatter
 */
export function parseFrontMatter(text: string): FrontMatter {
  throw new Error('TODO(you): implement parseFrontMatter in src/lib/frontMatter.ts')
}
