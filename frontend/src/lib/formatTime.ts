// Shows a number of seconds as a clock: 125 → "2:05", 5400 → "90:00".
// Minutes aren't turned into hours, because exam timers are usually shown in minutes.
// (Your own version of this is Steps 11–14 in src/practice/timer.ts.)
export function formatTime(totalSeconds: number): string {
  const seconds = Math.max(0, Math.ceil(totalSeconds))
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60
  return `${minutes}:${String(rest).padStart(2, '0')}`
}
