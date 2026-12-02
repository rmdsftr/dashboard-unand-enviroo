import type { JenisSaldo } from '../../types/api'
import './Badge.css'

export function Badge({ jenis }: { jenis: JenisSaldo }) {
  return (
    <span className={`ds-badge ds-badge--${jenis}`}>
      {jenis === 'rupiah' ? 'Rupiah' : 'Poin'}
    </span>
  )
}
