import { DonutChart } from '../components/charts/DonutChart'
import { Card } from '../components/ui/Card'
import { statusKartu, useKomposisi } from '../hooks/useDashboard'
import { KomposisiBody } from './skeletons'

export function KomposisiKategori() {
  const q = useKomposisi()
  const kategori = q.data?.kategori ?? []
  const state = statusKartu(q, kategori.length === 0)

  return (
    <Card
      judul="Komposisi per kategori"
      caption="Sampah bersatuan kg"
      className="ds-komposisi"
      state={state}
      onCobaLagi={q.refetch}
      pesanGagal="Gagal memuat komposisi kategori."
      skeleton={<KomposisiBody />}
    >
      <DonutChart
        kategori={kategori}
        total={q.data?.total ?? 0}
        label="Proporsi sampah per kategori"
      />
    </Card>
  )
}
