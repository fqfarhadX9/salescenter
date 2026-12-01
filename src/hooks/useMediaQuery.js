import { useCallback, useSyncExternalStore } from 'react'

/** true while the CSS media query matches, e.g. useMediaQuery('(min-width: 1200px)'). Updates on resize. */
export default function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}
