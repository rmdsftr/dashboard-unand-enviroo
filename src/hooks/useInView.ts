import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

const DIDUKUNG =
  typeof window !== 'undefined' && 'IntersectionObserver' in window

export function useInView(
  ref: RefObject<HTMLElement | null>,
  rootMargin: string,
): boolean {
  const [inView, setInView] = useState(!DIDUKUNG)

  useEffect(() => {
    if (inView) return

    const el = ref.current
    if (el === null) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setInView(true)
      },
      { rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, rootMargin, inView])

  return inView
}
