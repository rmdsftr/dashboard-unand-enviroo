import { useState } from 'react'
import { LineChart } from '../components/charts/LineChart'
import { Card } from '../components/ui/Card'
import { SegmentedControl } from '../components/ui/SegmentedControl'
import { StatBox } from '../components/ui/StatBox'
import { statusKartu, useTrend } from '../hooks/useDashboard'
import { useIsMobile } from '../hooks/useIsMobile'
import { SALDO_AWAL } from '../lib/defaults'
import { labelBulan, nilai } from '../lib/format'
import type { JenisSaldo } from '../types/api'
import { TrendBody } from './skeletons'
import './TrendPenjualan.css'

type Mode = 'total' | 'top'

const OPSI_SALDO: { nilai: JenisSaldo; label: string }[] = [
  { nilai: 'rupiah', label: 'Rupiah' },
  { nilai: 'poin', label: 'Poin' },
]

export function TrendPenjualan() {
  const isMobile = useIsMobile()
  const [saldo, setSaldo] = useState<JenisSaldo>(SALDO_AWAL)
  const [mode, setMode] = useState<Mode>('total')

  const q = useTrend(saldo)
  const data = q.data
  const bulan = data?.bulan ?? []
  const state = statusKartu(q, bulan.length === 0)

  const awal = bulan[0]
  const akhir = bulan[bulan.length - 1]
  const tahun = awal?.slice(0, 4) ?? ''
  const caption =
    awal && akhir
      ? `Per bulan · ${labelBulan(awal, !isMobile)} – ${labelBulan(akhir, !isMobile)} ${tahun}`
      : 'Per bulan'

  const seriData =
    mode === 'total'
      ? [{ nama: 'Total', nilai: data?.total ?? [] }]
      : (data?.top ?? []).map((t) => ({ nama: t.nama, nilai: t.nilai }))

  return (
    <Card
      judul="Trend penjualan ke pengepul"
      caption={caption}
      state={state}
      onCobaLagi={q.refetch}
      pesanGagal="Gagal memuat trend penjualan."
      skeleton={<TrendBody />}
      aksi={
        <div className="ds-trend__tabs">
          <SegmentedControl
            label="Jenis saldo"
            nilai={saldo}
            onChange={setSaldo}
            opsi={OPSI_SALDO}
          />
          <SegmentedControl
            label="Tampilan"
            nilai={mode}
            onChange={setMode}
            opsi={[
              { nilai: 'total', label: 'Total' },
              { nilai: 'top', label: isMobile ? 'Top 5' : 'Top 5 item' },
            ]}
          />
        </div>
      }
    >
      <div className="ds-trend__ringkas">
        <StatBox
          tone="green"
          ukuran="ringkas"
          label={`Total ${labelBulan(awal ?? '', false)} – ${labelBulan(akhir ?? '', false)}`}
          nilai={nilai(data?.totalPeriode ?? 0, saldo)}
        />
        <StatBox
          tone="bg"
          ukuran="ringkas"
          label={labelBulan(akhir ?? '', true)}
          nilai={nilai(data?.bulanTerakhir ?? 0, saldo)}
        />
      </div>

      <LineChart
        bulan={bulan}
        seriData={seriData}
        saldo={saldo}
        compact={isMobile}
        tampilTitik={mode === 'total'}
        tampilLegenda={mode === 'top'}
        label={`Grafik garis penjualan ${saldo} per bulan, ${labelBulan(awal ?? '', true)} sampai ${labelBulan(akhir ?? '', true)} ${tahun}`}
      />
    </Card>
  )
}
