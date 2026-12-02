import { useDeferredValue, useMemo, useState } from 'react'
import type { SampahItem } from '../types/api'
import type { Arah, SortKey } from '../lib/kolom'
import { KOLOM_SAMPAH } from '../lib/kolom'
import { angka } from '../lib/format'
import { useIsMobile } from './useIsMobile'

export function useSampahTabel(rows: SampahItem[] | undefined) {
  const isMobile = useIsMobile()
  const perHalaman = isMobile ? 5 : 10

  const [cari, setCari] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('volume')
  const [arah, setArah] = useState<Arah>('desc')
  const [halamanMentah, setHalamanMentah] = useState(0)

  const cariTertunda = useDeferredValue(cari)

  const tersaring = useMemo(() => {
    const q = cariTertunda.trim().toLowerCase()
    const dasar = rows ?? []

    const hasil = dasar.filter(
      (r) =>
        !q ||
        r.nama.toLowerCase().includes(q) ||
        r.kategori.toLowerCase().includes(q),
    )

    hasil.sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      const c =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av).localeCompare(String(bv), 'id')
      return arah === 'asc' ? c : -c
    })

    return hasil
  }, [rows, cariTertunda, sortKey, arah])

  const jumlahHalaman = Math.max(1, Math.ceil(tersaring.length / perHalaman))
  const halaman = Math.min(halamanMentah, jumlahHalaman - 1)

  const baris = tersaring.slice(
    halaman * perHalaman,
    halaman * perHalaman + perHalaman,
  )

  const dari = tersaring.length === 0 ? 0 : halaman * perHalaman + 1
  const sampai = Math.min(tersaring.length, halaman * perHalaman + perHalaman)
  const info = isMobile
    ? `${dari}–${sampai} dari ${angka(tersaring.length)} sampah`
    : `Menampilkan ${dari}–${sampai} dari ${angka(tersaring.length)} sampah`

  function urutkan(key: SortKey): void {
    if (key === sortKey) {
      setArah((a) => (a === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      const kolom = KOLOM_SAMPAH.find((k) => k.key === key)
      setArah(kolom?.numerik ? 'desc' : 'asc')
    }
    setHalamanMentah(0)
  }

  function ubahCari(v: string): void {
    setCari(v)
    setHalamanMentah(0)
  }

  return {
    cari,
    ubahCari,
    sortKey,
    arah,
    urutkan,
    baris,
    jumlahBaris: tersaring.length,
    halaman,
    jumlahHalaman,
    pilihHalaman: setHalamanMentah,
    info,
    isMobile,
    kosongKarenaCari: tersaring.length === 0 && cari.trim() !== '',
  }
}
