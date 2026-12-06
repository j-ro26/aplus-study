import type { FrontMatter } from '../types/content'

// ============================================================================
// FRONT MATTER — Steps 6 to 10   (finish Steps 1–5 in navigation.ts first!)
// ============================================================================
// Every lesson file starts with an info block called "front matter":
//
//   ---
//   id: core1-2-01
//   title: TCP, UDP, and Common Ports
//   objective: "2.1"
//   order: 1
//   ---
//
// These steps teach you to work with TEXT (called "strings"), so the app can read that block.
//
// NEW BIG IDEA FOR THESE STEPS — methods:
//   Strings come with built-in functions called METHODS. You use them with a dot:
//
//     'hello'.toUpperCase()   gives 'HELLO'
//     name.toUpperCase()      does the same to whatever text is in `name`
//
//   The dot means "use this method ON this value". Some methods take inputs in the brackets.

// ============================================================================
// STEP 6 — String methods and "and" (&&)
// ============================================================================
//
// GOAL: give back true if `value` starts AND ends with a double-quote character (").
//   isQuoted('"2.1"')     → true
//   isQuoted('RAM Types') → false
//   isQuoted('"oops')     → false   (only starts with one)
//
// NEW SYNTAX YOU NEED:
//
//   value.startsWith('x')  → true if value begins with 'x'.
//   value.endsWith('x')    → true if value ends with 'x'.
//
//   a && b                 → "and": true only when BOTH a and b are true.
//
//   '"'                    → a string containing one double-quote character.
//                            The outer single quotes ' ' mark where the string starts and ends;
//                            the " in the middle is the actual character.
//
// AN EXAMPLE:
//
//   function isShout(text: string): boolean {
//     return text.startsWith('!') && text.endsWith('!')
//   }
//
// CHECK: npm run practice -- -t "Step 6:"

export function isQuoted(value: string): boolean {
  throw new Error('TODO(you): Step 6')
}

// ============================================================================
// STEP 7 — Cutting strings with slice
// ============================================================================
//
// GOAL: if `value` is quoted, give it back WITHOUT the quotes. Otherwise give it back unchanged.
//   removeQuotes('"2.1"')     → '2.1'
//   removeQuotes('RAM Types') → 'RAM Types'
//
// NEW SYNTAX YOU NEED:
//
//   value.slice(start, end)  → cuts out part of a string, from position `start` up to (but NOT
//                              including) position `end`. Positions start at 0, like arrays.
//                              A NEGATIVE end counts from the back: -1 means "stop 1 before the end".
//
//     'pizza'.slice(1, 4)    → 'izz'   (positions 1, 2, 3)
//     'pizza'.slice(0, -1)   → 'pizz'  (drop the last character)
//     'pizza'.slice(2, -2)   → 'z'     (drop 2 from each end)
//
// Use your isQuoted from Step 6 in an if, like you did in Step 3.
//
// CHECK: npm run practice -- -t "Step 7:"

export function removeQuotes(value: string): string {
  throw new Error('TODO(you): Step 7')
}

// ============================================================================
// STEP 8 — Turning text into numbers
// ============================================================================
//
// GOAL: turn a front-matter value (always text when read from the file) into the right type.
//   parseValue('"2.1"')     → '2.1'        quoted → text without quotes (a string)
//   parseValue('3')         → 3            looks like a number → a real number
//   parseValue('RAM Types') → 'RAM Types'  anything else → text, unchanged
//
// WHY? '3' (text) and 3 (a number) are different to a computer. You can do math with 3,
// and sorting text puts '10' before '9'. Lesson order needs real numbers.
//
// NEW SYNTAX YOU NEED:
//
//   Number(text)        → turns text into a number. Number('3') gives 3.
//                         If the text isn't a number, you get NaN ("Not a Number"): Number('RAM') gives NaN.
//
//   Number.isNaN(x)     → true if x is NaN. (You can't check with === NaN — NaN is never equal to anything,
//                         not even itself! A famous programming quirk.)
//
//   const name = value  → makes a variable, like `let`, but one that can't be changed later.
//                         Use const by default; use let only when the value needs to change (like i in a loop).
//
// SUGGESTED SHAPE (three parts, each returns):
//   1. If it's quoted, return it without quotes.            (Steps 6 & 7)
//   2. Store Number(raw) in a const. If that's NaN, return raw unchanged.
//   3. Otherwise return the number.
//
// Why check quotes FIRST? Because "2.1" (an objective number) must stay text, even though it looks numeric.
//
// CHECK: npm run practice -- -t "Step 8:"

export function parseValue(raw: string): string | number {
  throw new Error('TODO(you): Step 8')
}

// ============================================================================
// STEP 9 — Finding things inside strings
// ============================================================================
//
// GOAL: from a line like 'title: RAM Types', give back the part BEFORE the first colon, without spaces.
//   getKey('title: RAM Types')  → 'title'
//   getKey('order: 3')          → 'order'
//
// NEW SYNTAX YOU NEED:
//
//   text.indexOf(':')  → the position of the FIRST ':' in text. 'ab:cd'.indexOf(':') gives 2.
//   text.trim()        → removes spaces from both ends. '  hi  '.trim() gives 'hi'.
//
//   Chaining: a method gives back a new value, so you can put another method right after it:
//     'pizza'.slice(0, 3).toUpperCase()  → first 'piz', then 'PIZ'
//
// HINT: store the colon's position in a const first, then use it with slice from Step 7.
//
// CHECK: npm run practice -- -t "Step 9:"

export function getKey(line: string): string {
  throw new Error('TODO(you): Step 9')
}

// ============================================================================
// STEP 10 — Practice: the other half
// ============================================================================
//
// GOAL: give back the part AFTER the first colon, without spaces.
//   getValue('title: RAM Types')          → 'RAM Types'
//   getValue('title: Ports: The Basics')  → 'Ports: The Basics'   (only the FIRST colon splits!)
//
// ONE NEW THING: slice with only ONE input cuts from there to the end.
//   'pizza'.slice(2)  → 'zza'
//
// Careful: you want to start AFTER the colon, not on it. What position is that?
//
// CHECK: npm run practice -- -t "Step 10:"

export function getValue(line: string): string {
  throw new Error('TODO(you): Step 10')
}

// ============================================================================
// Written by Claude — uses your Steps 6–10. You don't need to edit this.
// ============================================================================
// Splits a whole lesson file into { data, body }:
//   data = the front-matter values, like { title: 'RAM Types', order: 3 }
//   body = the lesson text after the closing ---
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
    if (line.includes(':')) {
      data[getKey(line)] = parseValue(getValue(line))
    }
  }

  const body = lines.slice(end + 1).join('\n')
  return { data, body }
}
