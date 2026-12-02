import type { JenisSaldo } from '../../types/api'
import {
  VIEWBOX,
  pathGaris,
  seri,
  skalaY,
  xPersen,
  yPersen,
} from '../../lib/chart'
import { cssVars } from '../../lib/css'
import { labelBulan, labelTick, nilai as formatNilai } from '../../lib/format'
import './LineChart.css'

type Seri = {
  nama: string
  nilai: number[]
}

type Props = {
  bulan: string[]
  seriData: Seri[]
  saldo: JenisSaldo
  label: string
  compact?: boolean
  tampilTitik?: boolean
  tampilLegenda?: boolean
}

export function LineChart({
  bulan,
  seriData,
  saldo,
  label,
  compact = false,
  tampilTitik = false,
  tampilLegenda = false,
}: Props) {
  const n = bulan.length
  const semua = seriData.flatMap((s) => s.nilai)
  const { niceMax, nilai: ticks } = skalaY(
    semua.length > 0 ? Math.max(...semua) : 0,
  )
  const utama = seriData[0]
  const paths = seriData.map((s) => pathGaris(s.nilai, niceMax))

  return (
    <div className="ds-chart">
      <div className="ds-chart__area">
        <div className="ds-chart__gutter" aria-hidden="true">
          {ticks.map((t) => (
            <span
              key={t}
              className="ds-chart__tick num"
              style={cssVars({ '--pos': `${yPersen(t, niceMax)}%` })}
            >
              {labelTick(t, saldo, compact)}
            </span>
          ))}
        </div>

        <div className="ds-chart__kolom">
          <div className="ds-chart__plot" key={paths.join('|')}>
            {ticks.map((t) => (
              <div
                key={t}
                className="ds-chart__grid"
                data-dasar={t === 0 ? 'true' : undefined}
                aria-hidden="true"
                style={cssVars({ '--pos': `${yPersen(t, niceMax)}%` })}
              />
            ))}

            <svg
              className="ds-chart__svg"
              role="img"
              aria-label={label}
              viewBox={VIEWBOX}
              preserveAspectRatio="none"
            >
              {seriData.map((s, i) => (
                <path
                  key={s.nama}
                  className="ds-chart__garis"
                  data-seri={seriData.length === 1 ? 'total' : seri(i)}
                  d={paths[i]}
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              ))}
            </svg>

            {tampilTitik &&
              utama?.nilai.map((v, m) => (
                <span
                  key={bulan[m] ?? m}
                  className="ds-chart__titik"
                  data-akhir={m === n - 1 ? 'true' : undefined}
                  aria-hidden="true"
                  style={cssVars({
                    '--x': `${xPersen(m, n)}%`,
                    '--y': `${yPersen(v, niceMax)}%`,
                    '--dot-t': n > 1 ? m / (n - 1) : 0,
                  })}
                />
              ))}
          </div>

          <div className="ds-chart__bulan" aria-hidden="true">
            {bulan.map((b, m) => (
              <span
                key={b}
                className="ds-chart__bulan-label"
                style={cssVars({ '--x': `${xPersen(m, n)}%` })}
              >
                {labelBulan(b)}
              </span>
            ))}
          </div>
        </div>
      </div>

      {tampilLegenda && (
        <ul className="ds-chart__legenda">
          {seriData.map((s, i) => (
            <li className="ds-chart__legenda-item" key={s.nama}>
              <span
                className="ds-chart__swatch"
                data-seri={seri(i)}
                aria-hidden="true"
              />
              <span className="ds-chart__legenda-nama">{s.nama}</span>
              <span className="ds-chart__legenda-nilai num">
                {formatNilai(s.nilai[s.nilai.length - 1] ?? 0, saldo)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
