import { useState } from 'react'
import { BarList } from '../components/charts/BarList'
import { Card } from '../components/ui/Card'
import { SegmentedControl } from '../components/ui/SegmentedControl'
import { statusKartu, useVolumeSampah } from '../hooks/useDashboard'
import { BATAS_VOLUME_KG, SATUAN_AWAL } from '../lib/defaults'
import { angka } from '../lib/format'
import type { Satuan } from '../types/api'
import { VolumeBody } from './skeletons'

const OPSI: { nilai: Satuan; label: string }[] = [
  { nilai: 'kg', label: 'kg' },
  { nilai: 'pcs', label: 'pcs' },
  { nilai: 'liter', label: 'liter' },
]

export function VolumeSampah() {
  const [satuan, setSatuan] = useState<Satuan>(SATUAN_AWAL)
  const limit = satuan === 'kg' ? BATAS_VOLUME_KG : 0

  const q = useVolumeSampah(satuan, limit)
  const items = q.data?.items ?? []
  const state = statusKartu(q, items.length === 0)

  const jumlahJenis = q.data?.jumlahJenis ?? 0
  const caption =
    satuan === 'kg'
      ? `${angka(BATAS_VOLUME_KG)} teratas dari ${angka(jumlahJenis)} jenis bersatuan kg`
      : `${angka(jumlahJenis)} jenis bersatuan ${satuan}`

  return (
    <Card
      judul="Volume per sampah"
      caption={caption}
      className="ds-volume"
      state={state}
      onCobaLagi={q.refetch}
      pesanGagal="Gagal memuat volume per sampah."
      skeleton={<VolumeBody />}
      aksi={
        <SegmentedControl
          label="Satuan"
          nilai={satuan}
          onChange={setSatuan}
          opsi={OPSI}
        />
      }
    >
      <BarList
        satuan={satuan}
        items={items.map((i) => ({
          id: i.masterSampahId,
          nama: i.nama,
          nilai: i.volume,
        }))}
      />
    </Card>
  )
}
