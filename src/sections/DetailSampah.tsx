import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { Pagination } from '../components/ui/Pagination'
import { SearchInput } from '../components/ui/SearchInput'
import { statusKartu, useSampah } from '../hooks/useDashboard'
import { usePeriode } from '../hooks/usePeriode'
import { useSampahTabel } from '../hooks/useSampahTabel'
import { KOLOM_SAMPAH } from '../lib/kolom'
import { angka, nilai, volume } from '../lib/format'
import { SampahBody } from './skeletons'
import './DetailSampah.css'

export function DetailSampah() {
  const { label: labelPeriode } = usePeriode()
  const q = useSampah()
  const semua = q.data?.items
  const t = useSampahTabel(semua)

  const state = statusKartu(q, (semua?.length ?? 0) === 0)

  return (
    <Card
      judul="Detail sampah"
      caption={`${angka(semua?.length ?? 0)} jenis sampah · ${labelPeriode}`}
      state={state}
      onCobaLagi={q.refetch}
      pesanGagal="Gagal memuat detail sampah."
      skeleton={<SampahBody />}
      aksi={
        <SearchInput
          label="Cari sampah"
          placeholder="Cari nama atau kategori"
          nilai={t.cari}
          onChange={t.ubahCari}
        />
      }
    >
      <div className="ds-tabel__scroll">
        <div className="ds-tabel" role="table" aria-label="Detail sampah">
          <div className="ds-tabel__baris ds-tabel__baris--head" role="row">
            {KOLOM_SAMPAH.map((k) => {
              const aktif = k.key === t.sortKey
              return (
                <div
                  key={k.key}
                  role="columnheader"
                  aria-sort={
                    aktif
                      ? t.arah === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <button
                    type="button"
                    className="ds-tabel__th"
                    data-kanan={k.rataKanan ? 'true' : undefined}
                    data-aktif={aktif ? 'true' : undefined}
                    onClick={() => t.urutkan(k.key)}
                  >
                    {k.label}
                    <span className="ds-tabel__panah" aria-hidden="true">
                      {aktif ? (t.arah === 'asc' ? '↑' : '↓') : ''}
                    </span>
                  </button>
                </div>
              )
            })}
          </div>

          {t.baris.map((r) => (
            <div className="ds-tabel__baris" role="row" key={r.masterSampahId}>
              <div className="ds-tabel__sel ds-tabel__sel--nama" role="cell">
                {r.nama}
              </div>
              <div className="ds-tabel__sel ds-tabel__sel--sub" role="cell">
                {r.kategori}
              </div>
              <div className="ds-tabel__sel ds-tabel__sel--sub" role="cell">
                {r.satuan}
              </div>
              <div
                className="ds-tabel__sel ds-tabel__sel--angka num"
                role="cell"
              >
                {volume(r.volume, r.satuan)}
              </div>
              <div className="ds-tabel__sel" role="cell">
                <Badge jenis={r.jenisSaldo} />
              </div>
              <div
                className="ds-tabel__sel ds-tabel__sel--total num"
                role="cell"
              >
                {nilai(r.totalPenjualan, r.jenisSaldo)}
              </div>
            </div>
          ))}

          {t.kosongKarenaCari && (
            <p className="ds-tabel__kosong">
              Tidak ada sampah yang cocok dengan pencarian.
            </p>
          )}
        </div>
      </div>

      <Pagination
        halaman={t.halaman}
        jumlahHalaman={t.jumlahHalaman}
        onPilih={t.pilihHalaman}
        info={t.info}
        compact={t.isMobile}
      />
    </Card>
  )
}
