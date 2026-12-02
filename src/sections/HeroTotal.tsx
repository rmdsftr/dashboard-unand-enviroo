import { CountUp } from '../components/ui/CountUp'
import { StatBox } from '../components/ui/StatBox'
import { ErrorState } from '../components/ui/states'
import { statusKartu, useRingkasan } from '../hooks/useDashboard'
import type { Satuan } from '../types/api'
import './HeroTotal.css'

function nol(satuan: Satuan) {
  return { satuan, volume: 0, jumlahJenis: 0 }
}

export function HeroTotal() {
  const q = useRingkasan()
  const state = statusKartu(q, false)
  const data = q.data

  const kg = data?.perSatuan.find((s) => s.satuan === 'kg') ?? nol('kg')
  const pcs = data?.perSatuan.find((s) => s.satuan === 'pcs') ?? nol('pcs')
  const liter = data?.perSatuan.find((s) => s.satuan === 'liter') ?? nol('liter')

  if (state === 'error') {
    return (
      <section className="ds-hero" aria-label="Total sampah terkumpul">
        <ErrorState pesan="Gagal memuat ringkasan." onCobaLagi={q.refetch} />
      </section>
    )
  }

  return (
    <section className="ds-hero" aria-label="Total sampah terkumpul">
      <div className="ds-hero__total">
        <span className="ds-hero__label">Total sampah terkumpul</span>
        <div className="ds-hero__angka">
          <span className="ds-hero__nilai num">
            <CountUp value={kg.volume} />
          </span>
          <span className="ds-hero__satuan">kg</span>
        </div>
        <span className="ds-hero__caption">
          dari{' '}
          <span className="num">
            <CountUp value={kg.jumlahJenis} />
          </span>{' '}
          jenis sampah bersatuan kg
        </span>
      </div>

      <div className="ds-hero__kotak">
        <StatBox
          tone="sage"
          label="Bersatuan pcs"
          nilai={<CountUp value={pcs.volume} />}
          satuan="pcs"
        />
        <StatBox
          tone="green"
          label="Bersatuan liter"
          nilai={<CountUp value={liter.volume} />}
          satuan="liter"
        />
        <StatBox
          tone="putih"
          label="Jenis sampah"
          nilai={<CountUp value={data?.jumlahJenis ?? 0} />}
          satuan="jenis"
        />
      </div>
    </section>
  )
}
