/**
 * TODO(you): Find the lessons just before and just after the current one.
 *
 * `lessons` is already sorted in order. Return the lesson before `currentId` as `previous`
 * and the one after it as `next`. Use null when there isn't one.
 *
 * Example, with lessons [a, b, c]:
 *   getAdjacentLessons(lessons, 'b')  →  { previous: a, next: c }
 *   getAdjacentLessons(lessons, 'a')  →  { previous: null, next: b }
 *   getAdjacentLessons(lessons, 'c')  →  { previous: b, next: null }
 *   getAdjacentLessons(lessons, 'zzz') → { previous: null, next: null }   (id not in the list)
 *
 * Hints:
 *   1. First find the POSITION (index) of the current lesson in the array.
 *      Look up: Array.prototype.findIndex — and what it returns when nothing matches.
 *   2. The previous lesson is at index - 1, the next at index + 1.
 *   3. Think about the edges: what's at index -1? What's past the last index?
 *
 * About the <T extends { id: string }> part: it's a "generic". It means this works with any kind of
 * object that has an `id` — full Lesson objects in the app, or simple { id: 'a' } objects in the tests.
 *
 * Check your work:  npm test -- navigation
 */
export function getAdjacentLessons<T extends { id: string }>(
  lessons: T[],
  currentId: string,
): { previous: T | null; next: T | null } {
  throw new Error('TODO(you): implement getAdjacentLessons in src/lib/navigation.ts')
}
