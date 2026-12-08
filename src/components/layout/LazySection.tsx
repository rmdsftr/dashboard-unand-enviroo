import { Suspense, useRef } from 'react'
import type { ReactNode } from 'react'
import { DrawGateContext } from '../../hooks/useDrawGate'
import { useInView } from '../../hooks/useInView'
import { ErrorBoundary } from '../ui/ErrorBoundary'
import './LazySection.css'

const MARGIN_PASANG = '400px 0px'
const MARGIN_TAMPIL = '0px'

const MARGIN_GAMBAR = '0px 0px -160px 0px'

type LazySectionProps = {
  id?: string
  className?: string
  fallback: ReactNode
  children: ReactNode
}

export function LazySection({
  id,
  className,
  fallback,
  children,
}: LazySectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const mounted = useInView(ref, MARGIN_PASANG)
  const revealed = useInView(ref, MARGIN_TAMPIL)
  const drawn = useInView(ref, MARGIN_GAMBAR)

  return (
    <div
      className={className ? `lazy-section ${className}` : 'lazy-section'}
      data-reveal={revealed ? 'in' : 'out'}
      data-draw={drawn ? 'in' : 'out'}
      id={id}
      ref={ref}
    >
      <DrawGateContext.Provider value={drawn}>
        {mounted ? (
          <ErrorBoundary>
            <Suspense fallback={fallback}>{children}</Suspense>
          </ErrorBoundary>
        ) : (
          fallback
        )}
      </DrawGateContext.Provider>
    </div>
  )
}
