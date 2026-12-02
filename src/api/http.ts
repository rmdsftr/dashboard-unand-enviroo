import type {
  ApiClient,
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
import { ApiError } from './error'

const BASE = import.meta.env.VITE_API_URL ?? ''

function paramPeriode(q: PeriodeQuery): URLSearchParams {
  const p = new URLSearchParams({ periode: q.periode })
  if (q.periode === 'custom') {
    if (q.dari) p.set('dari', q.dari)
    if (q.sampai) p.set('sampai', q.sampai)
  }
  return p
}

async function ambil<T>(
  path: string,
  params: URLSearchParams | null,
  signal?: AbortSignal,
): Promise<T> {
  const qs = params && [...params].length > 0 ? `?${params.toString()}` : ''
  const res = await fetch(`${BASE}/api${path}${qs}`, {
    signal,
    headers: { Accept: 'application/json' },
  })

  if (!res.ok) {
    let pesan = `Permintaan gagal (${res.status}).`
    const body: unknown = await res.json().catch(() => null)
    if (
      typeof body === 'object' &&
      body !== null &&
      'error' in body &&
      typeof (body as { error: unknown }).error === 'string'
    ) {
      pesan = (body as { error: string }).error
    }
    throw new ApiError(res.status, pesan)
  }

  return (await res.json()) as T
}

export const httpApi: ApiClient = {
  ringkasan(q, signal) {
    return ambil<Ringkasan>('/ringkasan', paramPeriode(q), signal)
  },

  komposisi(q, signal) {
    return ambil<Komposisi>('/komposisi', paramPeriode(q), signal)
  },

  volumeSampah(q: PeriodeQuery, satuan: Satuan, limit: number, signal) {
    const p = paramPeriode(q)
    p.set('satuan', satuan)
    if (limit > 0) p.set('limit', String(limit))
    return ambil<VolumeSampah>('/volume-sampah', p, signal)
  },

  trendPenjualan(saldo: JenisSaldo, signal) {
    return ambil<TrendPenjualan>(
      '/trend-penjualan',
      new URLSearchParams({ saldo }),
      signal,
    )
  },

  sampah(q, signal) {
    return ambil<Sampah>('/sampah', paramPeriode(q), signal)
  },

  bankSampah(signal) {
    return ambil<BankSampah>('/bank-sampah', null, signal)
  },
}
