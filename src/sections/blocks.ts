import { lazy } from 'react'
import type { ComponentType, LazyExoticComponent } from 'react'
import type { QueryClient } from '@tanstack/react-query'
import { qo } from '../api/queryOptions'
import { BATAS_VOLUME_KG, SALDO_AWAL, SATUAN_AWAL } from '../lib/defaults'
import type { PeriodeQuery } from '../types/api'

export type BlockId =
  | 'komposisi'
  | 'volume'
  | 'sampah'
  | 'trend'
  | 'bank-sampah'

type Block = {
  Component: LazyExoticComponent<ComponentType>
  load: () => Promise<unknown>
  prefetch: (qc: QueryClient, periode: PeriodeQuery | undefined) => void
}

const loadKomposisi = () =>
  import('./KomposisiKategori').then((m) => ({ default: m.KomposisiKategori }))
const loadVolume = () =>
  import('./VolumeSampah').then((m) => ({ default: m.VolumeSampah }))
const loadSampah = () =>
  import('./DetailSampah').then((m) => ({ default: m.DetailSampah }))
const loadTrend = () =>
  import('./TrendPenjualan').then((m) => ({ default: m.TrendPenjualan }))
const loadBankSampah = () =>
  import('./BankSampah').then((m) => ({ default: m.BankSampah }))

export const BLOCKS: Record<BlockId, Block> = {
  komposisi: {
    Component: lazy(loadKomposisi),
    load: loadKomposisi,
    prefetch: (qc, periode) => {
      if (periode === undefined) return
      void qc.prefetchQuery(qo.komposisi(periode))
    },
  },

  volume: {
    Component: lazy(loadVolume),
    load: loadVolume,
    prefetch: (qc, periode) => {
      if (periode === undefined) return
      void qc.prefetchQuery(
        qo.volumeSampah(periode, SATUAN_AWAL, BATAS_VOLUME_KG),
      )
    },
  },

  sampah: {
    Component: lazy(loadSampah),
    load: loadSampah,
    prefetch: (qc, periode) => {
      if (periode === undefined) return
      void qc.prefetchQuery(qo.sampah(periode))
    },
  },

  trend: {
    Component: lazy(loadTrend),
    load: loadTrend,
    prefetch: (qc) => {
      void qc.prefetchQuery(qo.trend(SALDO_AWAL))
    },
  },

  'bank-sampah': {
    Component: lazy(loadBankSampah),
    load: loadBankSampah,
    prefetch: (qc) => {
      void qc.prefetchQuery(qo.bankSampah())
    },
  },
}
