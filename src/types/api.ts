export const SATUAN = ['kg', 'pcs', 'liter'] as const
export type Satuan = (typeof SATUAN)[number]

export const JENIS_SALDO = ['rupiah', 'poin'] as const
export type JenisSaldo = (typeof JENIS_SALDO)[number]

export const PERIODE_IDS = ['bulan', '3bulan', 'tahun', 'custom'] as const
export type PeriodeId = (typeof PERIODE_IDS)[number]

export type PeriodeQuery = {
  periode: PeriodeId
  dari?: string
  sampai?: string
}

export type Rentang = {
  dari: string
  sampai: string
}

export type RingkasanSatuan = {
  satuan: Satuan
  volume: number
  jumlahJenis: number
}

export type Ringkasan = {
  periode: Rentang
  dataPer: string
  perSatuan: RingkasanSatuan[]
  jumlahJenis: number
}

export type KomposisiKategori = {
  nama: string
  volume: number
}

export type Komposisi = {
  satuan: 'kg'
  total: number
  kategori: KomposisiKategori[]
}

export type VolumeItem = {
  masterSampahId: number
  nama: string
  volume: number
}

export type VolumeSampah = {
  satuan: Satuan
  jumlahJenis: number
  items: VolumeItem[]
}

export type TrendItem = {
  masterSampahId: number
  nama: string
  nilai: number[]
}

export type TrendPenjualan = {
  saldo: JenisSaldo
  bulan: string[]
  total: number[]
  top: TrendItem[]
  totalPeriode: number
  bulanTerakhir: number
}

export type SampahItem = {
  masterSampahId: number
  nama: string
  kategori: string
  satuan: Satuan
  volume: number
  jenisSaldo: JenisSaldo
  totalPenjualan: number
}

export type Sampah = {
  items: SampahItem[]
}

export type BankItem = {
  kode: string
  nama: string
  terdaftar: number
  aktif: number
}

export type BankSampah = {
  jumlahBank: number
  totalNasabah: {
    terdaftar: number
    aktif: number
  }
  bank: BankItem[]
}

export type ApiClient = {
  ringkasan(q: PeriodeQuery, signal?: AbortSignal): Promise<Ringkasan>
  komposisi(q: PeriodeQuery, signal?: AbortSignal): Promise<Komposisi>
  volumeSampah(
    q: PeriodeQuery,
    satuan: Satuan,
    limit: number,
    signal?: AbortSignal,
  ): Promise<VolumeSampah>
  trendPenjualan(
    saldo: JenisSaldo,
    signal?: AbortSignal,
  ): Promise<TrendPenjualan>
  sampah(q: PeriodeQuery, signal?: AbortSignal): Promise<Sampah>
  bankSampah(signal?: AbortSignal): Promise<BankSampah>
}
