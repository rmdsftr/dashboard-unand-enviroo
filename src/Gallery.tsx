import { useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { PageContainer } from './components/layout/PageContainer'
import { Badge } from './components/ui/Badge'
import { Card } from './components/ui/Card'
import { Pagination } from './components/ui/Pagination'
import { SearchInput } from './components/ui/SearchInput'
import { SegmentedControl } from './components/ui/SegmentedControl'
import { StatBox } from './components/ui/StatBox'
import { Skeleton, SkeletonBaris } from './components/ui/states'
import { BarList } from './components/charts/BarList'
import { DonutChart } from './components/charts/DonutChart'
import { LineChart } from './components/charts/LineChart'
import {
  buatKomposisi,
  buatTrend,
  buatVolumeSampah,
} from './api/derive'
import { angka, nilai, tanggalSingkat } from './lib/format'
import { hariIniJakarta } from './lib/periode'
import type { JenisSaldo, PeriodeId, Satuan } from './types/api'
import './Gallery.css'

export default function Gallery() {
  const hariIni = hariIniJakarta()
  const komposisi = buatKomposisi({ periode: 'bulan' }, hariIni)

  const [periode, setPeriode] = useState<PeriodeId>('bulan')
  const [satuan, setSatuan] = useState<Satuan>('kg')
  const [saldo, setSaldo] = useState<JenisSaldo>('rupiah')
  const [mode, setMode] = useState<'total' | 'top'>('total')
  const [cari, setCari] = useState('')
  const [hal, setHal] = useState(0)
  const [halM, setHalM] = useState(1)

  const trend = buatTrend(saldo, hariIni)
  const volume = buatVolumeSampah({ periode: 'bulan' }, satuan, 10, hariIni)

  const seriData =
    mode === 'total'
      ? [{ nama: 'Total', nilai: trend.total }]
      : trend.top.map((t) => ({ nama: t.nama, nilai: t.nilai }))

  return (
    <div className="page">
      <Navbar dataPer={tanggalSingkat(hariIni)} />
      <PageContainer>
        <Card judul="Segmented control" caption="Empat grup yang dipakai dashboard">
          <div className="gal-kolom">
            <SegmentedControl
              label="Periode"
              variant="periode"
              kolom={4}
              nilai={periode}
              onChange={setPeriode}
              opsi={[
                { nilai: 'bulan', label: 'Bulan ini' },
                { nilai: '3bulan', label: '3 bulan' },
                { nilai: 'tahun', label: 'Tahun ini' },
                { nilai: 'custom', label: 'Custom' },
              ]}
            />
            <div className="gal-baris">
              <SegmentedControl
                label="Satuan"
                nilai={satuan}
                onChange={setSatuan}
                opsi={[
                  { nilai: 'kg', label: 'kg' },
                  { nilai: 'pcs', label: 'pcs' },
                  { nilai: 'liter', label: 'liter' },
                ]}
              />
              <SegmentedControl
                label="Jenis saldo"
                nilai={saldo}
                onChange={setSaldo}
                opsi={[
                  { nilai: 'rupiah', label: 'Rupiah' },
                  { nilai: 'poin', label: 'Poin' },
                ]}
              />
              <SegmentedControl
                label="Tampilan"
                nilai={mode}
                onChange={setMode}
                opsi={[
                  { nilai: 'total', label: 'Total' },
                  { nilai: 'top', label: 'Top 5 item' },
                ]}
              />
            </div>
          </div>
        </Card>

        <Card judul="StatBox" caption="Lima warna, dua ukuran">
          <div className="gal-grid3">
            <StatBox label="Bersatuan pcs" nilai="1.240" satuan="pcs" tone="sage" />
            <StatBox label="Bersatuan liter" nilai="385" satuan="liter" tone="green" />
            <StatBox label="Jenis sampah" nilai="28" satuan="jenis" tone="putih" />
          </div>
          <div className="gal-baris">
            <StatBox
              label="Total Jan – Nov"
              nilai={nilai(trend.totalPeriode, saldo)}
              tone="ink"
              ukuran="ringkas"
            />
            <StatBox
              label="November"
              nilai={nilai(trend.bulanTerakhir, saldo)}
              tone="bg"
              ukuran="ringkas"
            />
          </div>
        </Card>

        <Card judul="Badge, pencarian, pagination">
          <div className="gal-baris gal-baris--tengah">
            <Badge jenis="rupiah" />
            <Badge jenis="poin" />
          </div>
          <SearchInput
            label="Cari sampah"
            placeholder="Cari nama atau kategori"
            nilai={cari}
            onChange={setCari}
          />
          <Pagination
            halaman={hal}
            jumlahHalaman={3}
            onPilih={setHal}
            info={`Menampilkan ${hal * 10 + 1}–${Math.min(28, hal * 10 + 10)} dari 28 sampah`}
          />
          <Pagination
            compact
            halaman={halM}
            jumlahHalaman={6}
            onPilih={setHalM}
            info={`${halM * 5 + 1}–${Math.min(28, halM * 5 + 5)} dari 28 sampah`}
          />
        </Card>

        <Card
          judul="Komposisi per kategori"
          caption="Sampah bersatuan kg"
        >
          <DonutChart
            kategori={komposisi.kategori}
            total={komposisi.total}
            label="Proporsi sampah per kategori"
          />
        </Card>

        <Card
          judul="Volume per sampah"
          caption={`${volume.items.length} teratas dari ${volume.jumlahJenis} jenis bersatuan ${volume.satuan}`}
          aksi={
            <SegmentedControl
              label="Satuan"
              nilai={satuan}
              onChange={setSatuan}
              opsi={[
                { nilai: 'kg', label: 'kg' },
                { nilai: 'pcs', label: 'pcs' },
                { nilai: 'liter', label: 'liter' },
              ]}
            />
          }
        >
          <BarList
            satuan={volume.satuan}
            items={volume.items.map((i) => ({
              id: i.masterSampahId,
              nama: i.nama,
              nilai: i.volume,
            }))}
          />
        </Card>

        <Card
          judul="Trend penjualan ke pengepul"
          caption={`Per bulan · ${angka(trend.bulan.length)} bulan`}
          aksi={
            <div className="gal-baris">
              <SegmentedControl
                label="Jenis saldo"
                nilai={saldo}
                onChange={setSaldo}
                opsi={[
                  { nilai: 'rupiah', label: 'Rupiah' },
                  { nilai: 'poin', label: 'Poin' },
                ]}
              />
              <SegmentedControl
                label="Tampilan"
                nilai={mode}
                onChange={setMode}
                opsi={[
                  { nilai: 'total', label: 'Total' },
                  { nilai: 'top', label: 'Top 5 item' },
                ]}
              />
            </div>
          }
        >
          <LineChart
            bulan={trend.bulan}
            seriData={seriData}
            saldo={saldo}
            label="Grafik garis penjualan per bulan"
            tampilTitik={mode === 'total'}
            tampilLegenda={mode === 'top'}
          />
        </Card>

        <Card
          judul="Status kartu: memuat"
          caption="Skeleton seukuran isi aslinya"
          state="loading"
          skeleton={
            <>
              <Skeleton tinggi="var(--donut-size)" radius="var(--card-r)" />
              <SkeletonBaris jumlah={4} />
            </>
          }
        />
        <Card
          judul="Status kartu: gagal"
          state="error"
          onCobaLagi={() => window.location.reload()}
        />
        <Card judul="Status kartu: kosong" state="empty" />
        <Card judul="Status kartu: menunggu rentang" state="idle" />
      </PageContainer>
      <Footer />
    </div>
  )
}
