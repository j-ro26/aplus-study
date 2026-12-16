import { useEffect, useState } from 'react'

// After this long, explain why it's slow
export const SLOW_AFTER_MS = 5_000

// Shown while waiting for the server (e.g. "Grading your quiz…"). If it takes more than a few
// seconds, the server online is probably waking up from sleep, so say so instead of looking frozen.
export default function WaitingMessage({ text }: { text: string }) {
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_AFTER_MS)
    return () => clearTimeout(timer) // stop the timer if the answer arrives first
  }, [])

  // aria-live: screen readers announce the extra sentence when it appears
  return (
    <div aria-live="polite" className="mt-6 text-slate-400">
      <p>{text}</p>
      {slow && (
        <p className="mt-2 text-sm">
          The server may be waking up after being idle. This can take up to a minute. Your answers
          are safe; please keep this page open.
        </p>
      )}
    </div>
  )
}
