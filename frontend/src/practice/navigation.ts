// ============================================================================
// NAVIGATION — Steps 1 to 5
// ============================================================================
// PRACTICE: these steps rebuild the logic behind the "← Previous" and "Next →" buttons on lesson pages.
// The app itself uses src/lib/navigation.ts, so the site works whether or not these are finished.
// Do the steps IN ORDER. Each one teaches one new idea and builds on the last.
//
// Lines starting with // are COMMENTS. The computer ignores them — they're notes for humans.
//
// How to check a step (in the VS Code terminal, inside the frontend folder):
//     npm run practice -- -t "Step 1:"
// Green ✓ = done. Red × = not yet — read the message, it tells you what came out vs. what was expected.

// ============================================================================
// STEP 1 — Your first function: return and ===
// ============================================================================
//
// GOAL: give back `true` if `index` is 0, otherwise `false`.
//
// WHY 0? In programming, positions in a list start counting at 0, not 1.
// The first lesson is at index 0, the second at index 1, the third at index 2.
// So "is this the first lesson?" means "is the index 0?"
//
// READING THE LINE `export function isFirstLesson(index: number): boolean {` piece by piece:
//
//   export          → lets other files use this function (the test file uses it).
//   function        → "I'm making a function": a named piece of code you can run again and again.
//   isFirstLesson   → the function's name. Good names say what the function does.
//   (index: number) → the INPUT, called a "parameter". Its name is `index`.
//                     `: number` is its TYPE — it must be a number. TypeScript warns you otherwise.
//   : boolean       → the type of the OUTPUT. A boolean is always either `true` or `false`.
//   { ... }         → the curly braces wrap the function's BODY — the code that runs.
//
// NEW SYNTAX YOU NEED:
//
//   return x   → stops the function and hands back x as its answer.
//   a === b    → asks "is a equal to b?" and gives back true or false.
//                Use THREE equals signs. (One = means something different — you'll meet it in Step 5.)
//
// AN EXAMPLE that's similar (but not the same!):
//
//   function isTen(n: number): boolean {
//     return n === 10
//   }
//
//   isTen(10) gives true.   isTen(4) gives false.
//
// YOUR TASK: delete the `throw new Error(...)` line (it's a placeholder that just stops with a message),
// and write ONE line in its place.
//
// CHECK: npm run practice -- -t "Step 1:"

export function isFirstLesson(index: number): boolean {
  return index === 0
}

// ============================================================================
// STEP 2 — Two parameters and math
// ============================================================================
//
// GOAL: give back `true` if `index` is the LAST position in a list that has `totalLessons` items.
//
// THINK IT THROUGH: a list of 3 lessons has positions 0, 1, 2. The last position is 2.
// A list of 5 lessons has positions 0, 1, 2, 3, 4. The last position is 4.
// What do you do to 3 to get 2? To 5 to get 4? That's the last position, for any size.
//
// NEW SYNTAX YOU NEED:
//
//   (index: number, totalLessons: number)
//       → a function can take more than one input. Separate them with a comma.
//
//   +  -  *  /   → plus, minus, times, divide — they work like in math class.
//                  Math happens BEFORE === , so  a === b - 1  means  a === (b - 1).
//
// CHECK: npm run practice -- -t "Step 2:"

export function isLastLesson(index: number, totalLessons: number): boolean {
  return index === totalLessons - 1 
}

// ============================================================================
// STEP 3 — Making decisions with if, and the value null
// ============================================================================
//
// GOAL: give back the index of the lesson BEFORE this one.
//   - If this is the first lesson, there is no previous one → give back `null`.
//   - Otherwise → give back index - 1.
//
// NEW SYNTAX YOU NEED:
//
//   null              → a special value meaning "nothing here".
//
//   : number | null   → the | means "or". This function gives back a number OR null.
//
//   if (condition) {
//     ...code...
//   }
//       → runs the code inside the braces ONLY when the condition is true.
//         The condition goes inside the round brackets ( ).
//
//   isFirstLesson(index)
//       → you can CALL (run) a function you already wrote. Write its name, then the input in brackets.
//         It gives back true or false — perfect for an if condition!
//
// IMPORTANT IDEA: `return` stops the function immediately. So code AFTER an if-block
// only runs when the if's condition was false.
//
// AN EXAMPLE:
//
//   function describeAge(age: number): string {
//     if (age < 18) {
//       return 'minor'
//     }
//     return 'adult'
//   }
//
//   describeAge(12) → the if is true → returns 'minor' and stops.
//   describeAge(30) → the if is false → skips the braces → returns 'adult'.
//
// Your function will have the same shape: an if-block, then one more return after it.
//
// CHECK: npm run practice -- -t "Step 3:"

export function getPreviousIndex(index: number): number | null {
  throw new Error('TODO(you): Step 3')
}

// ============================================================================
// STEP 4 — Practice: same idea, other direction
// ============================================================================
//
// GOAL: give back the index of the lesson AFTER this one.
//   - If this is the last lesson → give back `null`.
//   - Otherwise → give back index + 1.
//
// NO NEW SYNTAX! Use the same pattern as Step 3, with the function you wrote in Step 2.
// Repetition is how syntax sticks — try to write it without looking back at Step 3.
//
// CHECK: npm run practice -- -t "Step 4:"

export function getNextIndex(index: number, totalLessons: number): number | null {
  throw new Error('TODO(you): Step 4')
}

// ============================================================================
// STEP 5 — Lists (arrays) and loops
// ============================================================================
//
// GOAL: find the position of `targetId` in the list `ids`.
//   findPosition(['a', 'b', 'c'], 'b')   → 1
//   findPosition(['a', 'b', 'c'], 'zzz') → -1   (not found; -1 is the usual "not found" answer)
//
// NEW SYNTAX YOU NEED:
//
//   string           → the type for text. Text values go in quotes: 'hello'
//   string[]         → an ARRAY (a list) of strings. Written like ['a', 'b', 'c'].
//   ids.length       → how many items are in the array. ['a', 'b', 'c'].length is 3.
//   ids[i]           → the item at position i. With ids = ['a', 'b', 'c'], ids[0] is 'a' and ids[2] is 'c'.
//
//   A "for loop" repeats code once for each position:
//
//     for (let i = 0; i < ids.length; i++) {
//       ...this code runs with i = 0, then i = 1, then i = 2, ...
//     }
//
//   The three parts inside the round brackets, separated by semicolons:
//     let i = 0          → make a variable called i that starts at 0.
//                          (`let` makes a variable — a named box holding a value.
//                           A single = means "put this value in the box".)
//     i < ids.length     → keep looping while this is true. < means "less than".
//     i++                → after each round, add 1 to i.
//
// AN EXAMPLE:
//
//   function hasZero(numbers: number[]): boolean {
//     for (let i = 0; i < numbers.length; i++) {
//       if (numbers[i] === 0) {
//         return true          // found one — stop right away
//       }
//     }
//     return false             // the loop finished without finding one
//   }
//
// Your function has the same shape, but returns a position instead of true/false.
// What should you return when you find it? What should you return after the loop?
//
// CHECK: npm run practice -- -t "Step 5:"

export function findPosition(ids: string[], targetId: string): number {
  throw new Error('TODO(you): Step 5')
}

// ============================================================================
// Written by Claude — uses your Steps 1–5. You don't need to edit this.
// ============================================================================
// Takes the list of lessons and the current lesson's id, and finds the lessons before and after it.
// It uses some syntax you haven't learned yet (like .map and <T>) — we'll get to those later.
export function getAdjacentLessons<T extends { id: string }>(
  lessons: T[],
  currentId: string,
): { previous: T | null; next: T | null } {
  // Make a list of just the ids: [lesson1, lesson2] → ['core1-2-01', 'core1-2-02']
  const ids = lessons.map((lesson) => lesson.id)
  const index = findPosition(ids, currentId)
  if (index === -1) {
    return { previous: null, next: null }
  }

  const previousIndex = getPreviousIndex(index)
  const nextIndex = getNextIndex(index, lessons.length)

  let previous: T | null = null
  if (previousIndex !== null) {
    previous = lessons[previousIndex]
  }
  let next: T | null = null
  if (nextIndex !== null) {
    next = lessons[nextIndex]
  }
  return { previous, next }
}
