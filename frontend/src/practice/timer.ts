// ============================================================================
// EXAM TIMER — Steps 11 to 14
// ============================================================================
// PRACTICE: these steps rebuild the countdown clock on the practice exam page ("⏱ 29:05").
// The app itself uses src/lib/formatTime.ts, so the exam works whether or not these are finished.
// Do the steps IN ORDER. Each one teaches one new idea.
//
// THE PLAN: the timer knows how many SECONDS are left, like 1745. People want to read "29:05".
//   Step 11: how many whole minutes?        1745 → 29
//   Step 12: how many seconds are left over? 1745 → 5
//   Step 13: always show two digits:         5 → '05'
//   Step 14: put it together:                1745 → '29:05'
//
// CHECK any step with: npm run practice -- -t "Step 11:"   (change the number)

// ============================================================================
// STEP 11 — Rounding down with Math.floor
// ============================================================================
//
// GOAL: turn seconds into WHOLE minutes (throw away anything left over).
//   wholeMinutes(120)  → 2
//   wholeMinutes(125)  → 2      (2 minutes and a bit — the "bit" is thrown away)
//   wholeMinutes(59)   → 0      (not quite a minute yet)
//
// You already know / for dividing (Step 2 was math). But 125 / 60 is 2.0833…, not 2.
//
// NEW SYNTAX:
//   Math.floor(x)  → rounds x DOWN to the whole number below it.
//                    Math is a toolbox built into JavaScript; floor is one of its tools.
//                    Think "floor" = go down to the floor.
//     Math.floor(7.9)  → 7
//     Math.floor(7.1)  → 7
//     Math.floor(7)    → 7
//
// AN EXAMPLE that's similar (but not the same!) — whole dozens in a number of eggs:
//
//   function wholeDozens(eggs: number): number {
//     return Math.floor(eggs / 12)
//   }
//   wholeDozens(30) → 2   (30 / 12 is 2.5, rounded down)
//
// YOUR TASK: replace the `throw new Error(...)` line with ONE line.
// CHECK: npm run practice -- -t "Step 11:"

export function wholeMinutes(totalSeconds: number): number {
  throw new Error('TODO(you): Step 11')
}

// ============================================================================
// STEP 12 — The leftover: the remainder operator %
// ============================================================================
//
// GOAL: the seconds left over AFTER taking out the whole minutes.
//   leftoverSeconds(125)  → 5     (125 seconds = 2 minutes and 5 seconds)
//   leftoverSeconds(120)  → 0     (exactly 2 minutes, nothing left over)
//   leftoverSeconds(59)   → 59
//
// NEW SYNTAX:
//   a % b  → the REMAINDER: what's left after taking as many whole b's out of a as you can.
//            (It's called "modulo" or "mod". It has nothing to do with percent!)
//     7 % 3   → 1    (two 3s make 6, and 1 is left)
//     9 % 3   → 0    (three 3s make exactly 9)
//     2 % 3   → 2    (no whole 3 fits, so all 2 are left)
//
// AN EXAMPLE that's similar — eggs left over after filling whole dozens:
//
//   function looseEggs(eggs: number): number {
//     return eggs % 12
//   }
//   looseEggs(30) → 6
//
// CHECK: npm run practice -- -t "Step 12:"

export function leftoverSeconds(totalSeconds: number): number {
  throw new Error('TODO(you): Step 12')
}

// ============================================================================
// STEP 13 — Two digits with padStart
// ============================================================================
//
// GOAL: turn a number into text that's always at least 2 characters, adding a '0' in front if needed.
//   twoDigits(5)   → '05'
//   twoDigits(42)  → '42'
//   twoDigits(0)   → '00'
// (A clock says 2:05, not 2:5.)
//
// NEW SYNTAX:
//   String(x)                 → turns x into text: String(5) → '5'
//   text.padStart(length, c)  → a string METHOD (you met methods in Step 6). It adds the character c
//                               to the START of text until it is `length` characters long.
//     'cat'.padStart(5, '*')  → '**cat'
//     'cats'.padStart(2, '*') → 'cats'   (already long enough, so nothing is added)
//
// padStart only works on text, not numbers — so turn the number into text first, then chain
// the method on (chaining was in Step 9).
//
// AN EXAMPLE that's similar — a 3-digit ticket number:
//
//   function ticketNumber(n: number): string {
//     return String(n).padStart(3, '0')
//   }
//   ticketNumber(7) → '007'
//
// CHECK: npm run practice -- -t "Step 13:"

export function twoDigits(n: number): string {
  throw new Error('TODO(you): Step 13')
}

// ============================================================================
// STEP 14 — Building text with template literals
// ============================================================================
//
// GOAL: put Steps 11–13 together into a clock.
//   formatClock(125)   → '2:05'
//   formatClock(1800)  → '30:00'
//   formatClock(9)     → '0:09'
//
// NEW SYNTAX — a "template literal": text between BACKTICKS ` (the key left of 1, under Esc).
//   Inside one, ${ ... } drops in the value of any code:
//     const name = 'Sam'
//     `Hi ${name}!`          → 'Hi Sam!'
//     `${2 + 3} apples`      → '5 apples'
//   It's an easier way to build text than gluing pieces together with +.
//
// AN EXAMPLE that's similar — feet and inches:
//
//   function height(totalInches: number): string {
//     return `${Math.floor(totalInches / 12)}' ${totalInches % 12}"`
//   }
//   height(70) → `5' 10"`
//
// YOUR TASK: CALL your own functions from Steps 11, 12, and 13 — don't redo their math.
// Note: the minutes are NOT padded ('2:05', not '02:05').
//
// CHECK: npm run practice -- -t "Step 14:"

export function formatClock(totalSeconds: number): string {
  throw new Error('TODO(you): Step 14')
}
