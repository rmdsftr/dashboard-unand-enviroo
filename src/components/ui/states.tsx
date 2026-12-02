import { cssVars } from '../../lib/css'
import './states.css'

type SkeletonProps = {
  lebar?: string
  tinggi?: string
  radius?: string
  className?: string
}

export function Skeleton({
  lebar = '100%',
  tinggi = 'var(--row-h)',
  radius = 'var(--r-pill)',
  className,
}: SkeletonProps) {
  return (
    <div
      className={className ? `ds-skeleton ${className}` : 'ds-skeleton'}
      style={cssVars({
        '--sk-w': lebar,
        '--sk-h': tinggi,
        '--sk-r': radius,
      })}
    />
  )
}

export function SkeletonBaris({ jumlah = 5 }: { jumlah?: number }) {
  return (
    <div className="ds-skeleton-list">
      {Array.from({ length: jumlah }, (_, i) => (
        <Skeleton key={i} tinggi="var(--row-h)" />
      ))}
    </div>
  )
}

export function ErrorState({
  pesan,
  onCobaLagi,
}: {
  pesan: string
  onCobaLagi?: () => void
}) {
  return (
    <div className="ds-state" role="alert">
      <p className="ds-state__pesan">{pesan}</p>
      {onCobaLagi && (
        <button type="button" className="ds-state__tombol" onClick={onCobaLagi}>
          Coba lagi
        </button>
      )}
    </div>
  )
}

export function EmptyState({ pesan }: { pesan: string }) {
  return (
    <div className="ds-state">
      <p className="ds-state__pesan">{pesan}</p>
    </div>
  )
}
