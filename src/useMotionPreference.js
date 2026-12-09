import { useSyncExternalStore } from 'react'

const preference = window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(notify) {
  preference.addEventListener('change', notify)
  return () => preference.removeEventListener('change', notify)
}

export function useMotionPreference() {
  return useSyncExternalStore(subscribe, () => preference.matches)
}
