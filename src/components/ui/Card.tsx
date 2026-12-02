import { useId } from 'react'
import type { ReactNode } from 'react'
import type { CardState } from '../../types/ui'
import { EmptyState, ErrorState } from './states'
import './Card.css'

type CardProps = {
  judul: string
  caption?: ReactNode
  aksi?: ReactNode
  state?: CardState
  pesanKosong?: string
  pesanGagal?: string
  onCobaLagi?: () => void
  skeleton?: ReactNode
  children?: ReactNode
  className?: string
}

export function Card({
  judul,
  caption,
  aksi,
  state = 'ready',
  pesanKosong = 'Belum ada data pada periode ini.',
  pesanGagal = 'Gagal memuat data.',
  onCobaLagi,
  skeleton,
  children,
  className,
}: CardProps) {
  const judulId = useId()

  return (
    <section
      className={className ? `ds-card ${className}` : 'ds-card'}
      aria-labelledby={judulId}
    >
      <div className="ds-card__head">
        <div className="ds-card__titles">
          <h2 className="ds-card__judul" id={judulId}>
            {judul}
          </h2>
          {caption != null && <p className="ds-card__caption">{caption}</p>}
        </div>
        {aksi != null && <div className="ds-card__aksi">{aksi}</div>}
      </div>

      <div
        className="ds-card__body"
        data-state={state}
        aria-busy={state === 'loading' ? true : undefined}
      >
        {state === 'loading' && skeleton}
        {state === 'error' && (
          <ErrorState pesan={pesanGagal} onCobaLagi={onCobaLagi} />
        )}
        {state === 'empty' && <EmptyState pesan={pesanKosong} />}
        {state === 'idle' && (
          <EmptyState pesan="Lengkapi rentang tanggal untuk melihat data." />
        )}
        {state === 'ready' && children}
      </div>
    </section>
  )
}
