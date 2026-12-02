import type { Satuan } from '../../types/api'
import { cssVars } from '../../lib/css'
import { volume } from '../../lib/format'
import './BarList.css'

type Baris = {
  id: number | string
  nama: string
  nilai: number
}

type Props = {
  items: Baris[]
  satuan: Satuan
}

export function BarList({ items, satuan }: Props) {
  const maks = items.reduce((m, it) => Math.max(m, it.nilai), 0)

  return (
    <ul className="ds-bars">
      {items.map((it, i) => (
        <li className="ds-bar" key={it.id}>
          <span
            className="ds-bar__isi"
            aria-hidden="true"
            style={cssVars({
              '--bar-w': `${maks > 0 ? (it.nilai / maks) * 100 : 0}%`,
              '--bar-i': i,
            })}
          />
          <span className="ds-bar__nama">{it.nama}</span>
          <span className="ds-bar__nilai num">{volume(it.nilai, satuan)}</span>
        </li>
      ))}
    </ul>
  )
}
