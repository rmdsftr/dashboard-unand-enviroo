import type { JenisSaldo, PeriodeQuery, Satuan } from '../types/api'

export const qk = {
  ringkasan: (p: PeriodeQuery) => ['ringkasan', p] as const,
  komposisi: (p: PeriodeQuery) => ['komposisi', p] as const,
  volumeSampah: (p: PeriodeQuery, satuan: Satuan, limit: number) =>
    ['volume-sampah', p, satuan, limit] as const,
  trend: (saldo: JenisSaldo) => ['trend-penjualan', saldo] as const,
  sampah: (p: PeriodeQuery) => ['sampah', p] as const,
  bankSampah: () => ['bank-sampah'] as const,
}
