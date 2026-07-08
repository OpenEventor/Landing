import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const COUNTER_ID = 110509486

declare global {
  interface Window {
    ym?: (id: number, action: string, ...args: unknown[]) => void
  }
}

/**
 * Sends a Yandex.Metrika pageview on client-side route changes. The counter in
 * index.html only registers the initial load, so without this SPA navigations
 * (e.g. Home → Downloads) would go uncounted.
 */
export default function MetrikaTracker() {
  const { pathname, search } = useLocation()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      // The init call in index.html already counted the initial page load.
      first.current = false
      return
    }
    window.ym?.(COUNTER_ID, 'hit', pathname + search)
  }, [pathname, search])

  return null
}
