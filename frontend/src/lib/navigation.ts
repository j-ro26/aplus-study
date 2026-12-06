// Finds the lessons just before and after the current one, for the "← Previous" / "Next →" links.
// `lessons` must already be sorted. Gives null where there is no lesson (start or end of the list).
// (Your step-by-step version of this lives in src/practice/navigation.ts.)
export function getAdjacentLessons<T extends { id: string }>(
  lessons: T[],
  currentId: string,
): { previous: T | null; next: T | null } {
  const index = lessons.findIndex((lesson) => lesson.id === currentId)
  if (index === -1) {
    return { previous: null, next: null }
  }
  return {
    previous: lessons[index - 1] ?? null,
    next: lessons[index + 1] ?? null,
  }
}
