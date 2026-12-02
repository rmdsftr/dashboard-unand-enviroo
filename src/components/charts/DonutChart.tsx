import { seri, stopDonut } from '../../lib/chart'
import { cssVars } from '../../lib/css'
import { persen, volume } from '../../lib/format'
import './DonutChart.css'

type Props = {
  kategori: { nama: string; volume: number }[]
  total: number
  label: string
}

export function DonutChart({ kategori, total, label }: Props) {
  const stops = stopDonut(kategori.map((k) => k.volume))

  return (
    <div className="ds-donut-blok">
      <div className="ds-donut-wrap">
        <div
          key={stops}
          className="ds-donut"
          role="img"
          aria-label={label}
          style={cssVars({ '--donut-stops': stops })}
        >
          <div className="ds-donut__lubang">
            <span className="ds-donut__angka num">{kategori.length}</span>
            <span className="ds-donut__satuan">kategori</span>
          </div>
        </div>
      </div>

      <ul className="ds-legenda">
        {kategori.map((k, i) => (
          <li className="ds-legenda__baris" key={k.nama}>
            <span
              className="ds-legenda__titik"
              data-seri={seri(i)}
              aria-hidden="true"
            />
            <span className="ds-legenda__nama">{k.nama}</span>
            <span className="ds-legenda__nilai num">
              {volume(k.volume, 'kg')}
            </span>
            <span className="ds-legenda__persen num">
              {persen(total > 0 ? (k.volume / total) * 100 : 0)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
