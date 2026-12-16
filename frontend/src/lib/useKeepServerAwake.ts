import { useEffect } from 'react'
import { pingServer } from './api'

// The free server online falls asleep after 15 minutes without any requests, and waking it up
// takes about a minute. During a long quiz the page sends nothing until the end, so the server
// could fall asleep just before your answers are graded. To prevent that, this sends a tiny
// request every 10 minutes while the site is open on screen, and again when you come back to the tab.
export const PING_EVERY_MS = 10 * 60_000

export function useKeepServerAwake(): void {
  // useEffect runs code after the page appears. The function it returns runs when the page goes
  // away, so the timer and listener are cleaned up instead of piling up.
  useEffect(() => {
    function pingIfVisible() {
      // 'visible' = this tab is the one on screen. Background tabs don't keep the server awake.
      if (document.visibilityState === 'visible') void pingServer()
    }

    const timer = setInterval(pingIfVisible, PING_EVERY_MS)
    document.addEventListener('visibilitychange', pingIfVisible)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', pingIfVisible)
    }
  }, [])
}
