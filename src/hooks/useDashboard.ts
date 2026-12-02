import { useQuery } from '@tanstack/react-query'
import type { UseQueryResult } from '@tanstack/react-query'
import { qo } from '../api/queryOptions'
import type {
  BankSampah,
  JenisSaldo,
  Komposisi,
  PeriodeQuery,
  Ringkasan,
  Sampah,
  Satuan,
  TrendPenjualan,
  VolumeSampah,
} from '../types/api'
import type { CardState } from '../types/ui'
import { usePeriode } from './usePeriode'

const KOSONG: PeriodeQuery = { periode: 'custom', dari: '', sampai: '' }

export function useRingkasan(): UseQueryResult<Ringkasan> {
  const { query } = usePeriode()
  return useQuery({
    ...qo.ringkasan(query ?? KOSONG),
    enabled: query !== undefined,
  })
}

export function useKomposisi(): UseQueryResult<Komposisi> {
  const { query } = usePeriode()
  return useQuery({
    ...qo.komposisi(query ?? KOSONG),
    enabled: query !== undefined,
  })
}

export function useVolumeSampah(
  satuan: Satuan,
  limit: number,
): UseQueryResult<VolumeSampah> {
  const { query } = usePeriode()
  return useQuery({
    ...qo.volumeSampah(query ?? KOSONG, satuan, limit),
    enabled: query !== undefined,
  })
}

export function useTrend(saldo: JenisSaldo): UseQueryResult<TrendPenjualan> {
  return useQuery(qo.trend(saldo))
}

export function useSampah(): UseQueryResult<Sampah> {
  const { query } = usePeriode()
  return useQuery({
    ...qo.sampah(query ?? KOSONG),
    enabled: query !== undefined,
  })
}

export function useBankSampah(): UseQueryResult<BankSampah> {
  return useQuery(qo.bankSampah())
}

export function useRingkasanCache(): Ringkasan | undefined {
  const { query } = usePeriode()
  const { data } = useQuery({
    ...qo.ringkasan(query ?? KOSONG),
    enabled: false,
  })
  return data
}

export function statusKartu(
  r: Pick<
    UseQueryResult<unknown>,
    'isPending' | 'isError' | 'fetchStatus' | 'data'
  >,
  kosong: boolean,
): CardState {
  if (r.isPending && r.fetchStatus === 'idle' && r.data === undefined) {
    return 'idle'
  }
  if (r.isPending) return 'loading'
  if (r.isError) return 'error'
  if (kosong) return 'empty'
  return 'ready'
}
