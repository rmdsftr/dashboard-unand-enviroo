import type { BankSampah, SampahItem } from '../types/api'

export const SUMBER_SAMPAH: SampahItem[] = [
  { masterSampahId: 12, nama: 'Kardus', kategori: 'Kertas & kardus', satuan: 'kg', volume: 2140, jenisSaldo: 'rupiah', totalPenjualan: 4280000 },
  { masterSampahId: 10, nama: 'Kertas HVS', kategori: 'Kertas & kardus', satuan: 'kg', volume: 1680, jenisSaldo: 'rupiah', totalPenjualan: 4200000 },
  { masterSampahId: 11, nama: 'Botol PET', kategori: 'Plastik', satuan: 'kg', volume: 1520, jenisSaldo: 'rupiah', totalPenjualan: 6080000 },
  { masterSampahId: 13, nama: 'Kaca beling', kategori: 'Kaca', satuan: 'kg', volume: 1010, jenisSaldo: 'rupiah', totalPenjualan: 505000 },
  { masterSampahId: 14, nama: 'Gelas plastik', kategori: 'Plastik', satuan: 'kg', volume: 980, jenisSaldo: 'poin', totalPenjualan: 9800 },
  { masterSampahId: 15, nama: 'Plastik campur', kategori: 'Plastik', satuan: 'kg', volume: 860, jenisSaldo: 'poin', totalPenjualan: 4300 },
  { masterSampahId: 30, nama: 'Kaleng aluminium', kategori: 'Logam', satuan: 'kg', volume: 760, jenisSaldo: 'rupiah', totalPenjualan: 9120000 },
  { masterSampahId: 16, nama: 'Koran', kategori: 'Kertas & kardus', satuan: 'kg', volume: 620, jenisSaldo: 'rupiah', totalPenjualan: 1860000 },
  { masterSampahId: 17, nama: 'Besi', kategori: 'Logam', satuan: 'kg', volume: 540, jenisSaldo: 'rupiah', totalPenjualan: 1890000 },
  { masterSampahId: 18, nama: 'Kertas duplex', kategori: 'Kertas & kardus', satuan: 'kg', volume: 380, jenisSaldo: 'rupiah', totalPenjualan: 380000 },
  { masterSampahId: 19, nama: 'Karung bekas', kategori: 'Lainnya', satuan: 'kg', volume: 310, jenisSaldo: 'poin', totalPenjualan: 1550 },
  { masterSampahId: 20, nama: 'Kaca lembaran', kategori: 'Kaca', satuan: 'kg', volume: 300, jenisSaldo: 'rupiah', totalPenjualan: 90000 },
  { masterSampahId: 21, nama: 'Kain perca', kategori: 'Lainnya', satuan: 'kg', volume: 280, jenisSaldo: 'poin', totalPenjualan: 1400 },
  { masterSampahId: 22, nama: 'Kresek', kategori: 'Plastik', satuan: 'kg', volume: 260, jenisSaldo: 'poin', totalPenjualan: 1300 },
  { masterSampahId: 23, nama: 'Styrofoam', kategori: 'Lainnya', satuan: 'kg', volume: 260, jenisSaldo: 'poin', totalPenjualan: 1300 },
  { masterSampahId: 24, nama: 'Tutup botol', kategori: 'Plastik', satuan: 'kg', volume: 190, jenisSaldo: 'rupiah', totalPenjualan: 950000 },
  { masterSampahId: 25, nama: 'Plastik keras (PP)', kategori: 'Plastik', satuan: 'kg', volume: 150, jenisSaldo: 'rupiah', totalPenjualan: 525000 },
  { masterSampahId: 26, nama: 'Kaleng besi', kategori: 'Logam', satuan: 'kg', volume: 140, jenisSaldo: 'rupiah', totalPenjualan: 210000 },
  { masterSampahId: 27, nama: 'Kuningan', kategori: 'Logam', satuan: 'kg', volume: 60, jenisSaldo: 'rupiah', totalPenjualan: 3000000 },
  { masterSampahId: 28, nama: 'Tembaga', kategori: 'Logam', satuan: 'kg', volume: 40, jenisSaldo: 'rupiah', totalPenjualan: 3200000 },
  { masterSampahId: 29, nama: 'Botol kaca utuh', kategori: 'Kaca', satuan: 'pcs', volume: 520, jenisSaldo: 'poin', totalPenjualan: 2600 },
  { masterSampahId: 31, nama: 'Galon', kategori: 'Plastik', satuan: 'pcs', volume: 210, jenisSaldo: 'rupiah', totalPenjualan: 630000 },
  { masterSampahId: 32, nama: 'Jeriken', kategori: 'Plastik', satuan: 'pcs', volume: 180, jenisSaldo: 'rupiah', totalPenjualan: 360000 },
  { masterSampahId: 33, nama: 'Kaleng cat', kategori: 'Logam', satuan: 'pcs', volume: 146, jenisSaldo: 'poin', totalPenjualan: 730 },
  { masterSampahId: 34, nama: 'Elektronik kecil', kategori: 'Lainnya', satuan: 'pcs', volume: 120, jenisSaldo: 'rupiah', totalPenjualan: 600000 },
  { masterSampahId: 35, nama: 'Aki bekas', kategori: 'Lainnya', satuan: 'pcs', volume: 64, jenisSaldo: 'rupiah', totalPenjualan: 1600000 },
  { masterSampahId: 36, nama: 'Minyak jelantah', kategori: 'Lainnya', satuan: 'liter', volume: 340, jenisSaldo: 'rupiah', totalPenjualan: 1360000 },
  { masterSampahId: 37, nama: 'Oli bekas', kategori: 'Lainnya', satuan: 'liter', volume: 45, jenisSaldo: 'poin', totalPenjualan: 450 },
]

export const KURVA_BULAN = [
  0.42, 0.5, 0.47, 0.58, 0.63, 0.55, 0.69, 0.74, 0.81, 0.9, 1, 1.08,
] as const

export const BANK_SAMPAH: BankSampah = {
  jumlahBank: 2,
  totalNasabah: { terdaftar: 270, aktif: 149 },
  bank: [
    {
      kode: 'bs-swct',
      nama: 'Bank Sampah SWCT',
      terdaftar: 152,
      aktif: 88,
    },
    {
      kode: 'bs-enviro-andalas',
      nama: 'Bank Sampah Enviro Andalas',
      terdaftar: 118,
      aktif: 61,
    },
  ],
}
