import { Suspense, useEffect, useRef, useState } from 'react'
import type { Dispatch, ReactNode, RefObject, SetStateAction } from 'react'
import { ErrorBoundary } from '../ui/ErrorBoundary'
import './LazySection.css'

const MARGIN_PASANG = '400px 0px'

const DIDUKUNG =
  typeof window !== 'undefined' && 'IntersectionObserver' in window

type LazySectionProps = {
  id?: string
  fallback: ReactNode
  children: ReactNode
}

function useOnceInView(
  ref: RefObject<HTMLElement | null>,
  rootMargin: string,
  done: boolean,
  setDone: Dispatch<SetStateAction<boolean>>,
): void {
  useEffect(() => {
    if (done) return

    const el = ref.current
    if (el === null) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setDone(true)
      },
      { rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, rootMargin, done, setDone])
}

export function LazySection({ id, fallback, children }: LazySectionProps) {
  const [mounted, setMounted] = useState(!DIDUKUNG)
  const [revealed, setRevealed] = useState(!DIDUKUNG)
  const ref = useRef<HTMLDivElement>(null)

  useOnceInView(ref, MARGIN_PASANG, mounted, setMounted)
  useOnceInView(ref, '0px', revealed, setRevealed)

  return (
    <div
      className="lazy-section"
      data-reveal={revealed ? 'in' : 'out'}
      id={id}
      ref={ref}
    >
      {mounted ? (
        <ErrorBoundary>
          <Suspense fallback={fallback}>{children}</Suspense>
        </ErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  )
}
