import { useSyncExternalStore } from 'react'
import { MQ_MOBILE } from '../lib/breakpoint'

function subscribe(onChange: () => void): () => void {
  const mql = window.matchMedia(MQ_MOBILE)
  mql.addEventListener('change', onChange)
  return () => mql.removeEventListener('change', onChange)
}

function getSnapshot(): boolean {
  return window.matchMedia(MQ_MOBILE).matches
}

function getServerSnapshot(): boolean {
  return false
}

export function useIsMobile(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
