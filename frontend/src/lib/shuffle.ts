// Returns the numbers 0..count-1 in random order, e.g. shuffledIndexes(4) → [2, 0, 3, 1].
// Quizzes use this to show answer choices in a different order each attempt, so the correct
// answer isn't always in the same position. Uses the Fisher–Yates shuffle (every order equally likely).
export function shuffledIndexes(count: number, random: () => number = Math.random): number[] {
  const indexes = Array.from({ length: count }, (_, i) => i)
  for (let i = indexes.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[indexes[i], indexes[j]] = [indexes[j], indexes[i]]
  }
  return indexes
}
