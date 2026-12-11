// Turns an ISO date/time from the server into something readable, e.g. "Dec 10, 2026, 9:05 AM",
// shown in the learner's own time zone.
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}
