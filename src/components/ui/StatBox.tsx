import type { ReactNode } from 'react'
import './StatBox.css'

type Props = {
  label: string
  nilai: ReactNode
  satuan?: string
  tone: 'sage' | 'green' | 'putih' | 'ink' | 'bg'
  ukuran?: 'hero' | 'ringkas'
}

export function StatBox({ label, nilai, satuan, tone, ukuran = 'hero' }: Props) {
  return (
    <div className={`ds-stat ds-stat--${tone} ds-stat--${ukuran}`}>
      <span className="ds-stat__label">{label}</span>
      <span className="ds-stat__nilai">
        <span className="ds-stat__angka num">{nilai}</span>
        {satuan != null && <span className="ds-stat__satuan">{satuan}</span>}
      </span>
    </div>
  )
}
