import { queryOptions } from '@tanstack/react-query'
import { api } from './client'
import { qk } from './queryKeys'
import type { JenisSaldo, PeriodeQuery, Satuan } from '../types/api'

export const qo = {
  ringkasan: (p: PeriodeQuery) =>
    queryOptions({
      queryKey: qk.ringkasan(p),
      queryFn: ({ signal }) => api.ringkasan(p, signal),
    }),

  komposisi: (p: PeriodeQuery) =>
    queryOptions({
      queryKey: qk.komposisi(p),
      queryFn: ({ signal }) => api.komposisi(p, signal),
    }),

  volumeSampah: (p: PeriodeQuery, satuan: Satuan, limit: number) =>
    queryOptions({
      queryKey: qk.volumeSampah(p, satuan, limit),
      queryFn: ({ signal }) => api.volumeSampah(p, satuan, limit, signal),
    }),

  trend: (saldo: JenisSaldo) =>
    queryOptions({
      queryKey: qk.trend(saldo),
      queryFn: ({ signal }) => api.trendPenjualan(saldo, signal),
    }),

  sampah: (p: PeriodeQuery) =>
    queryOptions({
      queryKey: qk.sampah(p),
      queryFn: ({ signal }) => api.sampah(p, signal),
    }),

  bankSampah: () =>
    queryOptions({
      queryKey: qk.bankSampah(),
      queryFn: ({ signal }) => api.bankSampah(signal),
    }),
}
