import type { SampahItem } from '../types/api'

export type SortKey = keyof Pick<
  SampahItem,
  'nama' | 'kategori' | 'satuan' | 'volume' | 'jenisSaldo' | 'totalPenjualan'
>

export type Arah = 'asc' | 'desc'

export type Kolom = {
  key: SortKey
  label: string
  numerik: boolean
  rataKanan: boolean
}

export const KOLOM_SAMPAH: Kolom[] = [
  { key: 'nama', label: 'Nama sampah', numerik: false, rataKanan: false },
  { key: 'kategori', label: 'Kategori', numerik: false, rataKanan: false },
  { key: 'satuan', label: 'Satuan', numerik: false, rataKanan: false },
  { key: 'volume', label: 'Volume', numerik: true, rataKanan: true },
  { key: 'jenisSaldo', label: 'Jenis saldo', numerik: false, rataKanan: false },
  {
    key: 'totalPenjualan',
    label: 'Total penjualan',
    numerik: true,
    rataKanan: true,
  },
]
