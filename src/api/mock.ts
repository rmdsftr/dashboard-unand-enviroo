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
import { hariIniJakarta, hitungRentang } from '../lib/periode'
import { ApiError } from './error'
import { skenarioUntuk } from './scenario'
import type { Endpoint } from './scenario'
import {
  buatBankSampah,
  buatKomposisi,
  buatRingkasan,
  buatSampah,
  buatTrend,
  buatVolumeSampah,
  daftarBulan,
} from './derive'

function tunggu(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason as Error)
      return
    }
    const timer = setTimeout(resolve, ms)
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(signal.reason as Error)
      },
      { once: true },
    )
  })
}

function menggantung(signal?: AbortSignal): Promise<never> {
  return new Promise((_, reject) => {
    if (signal?.aborted) {
      reject(signal.reason as Error)
      return
    }
    signal?.addEventListener(
      'abort',
      () => reject(signal.reason as Error),
      { once: true },
    )
  })
}

async function jalankan<T>(
  endpoint: Endpoint,
  isi: () => T,
  kosong: () => T,
  signal?: AbortSignal,
): Promise<T> {
  const skenario = skenarioUntuk(endpoint)

  if (skenario === 'loading') return menggantung(signal)

  await tunggu(skenario === 'slow' ? 2500 : 220 + Math.random() * 380, signal)

  if (skenario === 'error') {
    throw new ApiError(503, 'Gagal memuat data.')
  }

  return structuredClone(skenario === 'empty' ? kosong() : isi())
}

export const mockApi: ApiClient = {
  ringkasan(q: PeriodeQuery, signal?: AbortSignal): Promise<Ringkasan> {
    const hariIni = hariIniJakarta()
    return jalankan(
      'ringkasan',
      () => buatRingkasan(q, hariIni),
      () => ({
        periode: hitungRentang(q, hariIni) ?? { dari: hariIni, sampai: hariIni },
        dataPer: hariIni,
        perSatuan: [],
        jumlahJenis: 0,
      }),
      signal,
    )
  },

  komposisi(q: PeriodeQuery, signal?: AbortSignal): Promise<Komposisi> {
    return jalankan(
      'komposisi',
      () => buatKomposisi(q),
      () => ({ satuan: 'kg', total: 0, kategori: [] }),
      signal,
    )
  },

  volumeSampah(
    q: PeriodeQuery,
    satuan: Satuan,
    limit: number,
    signal?: AbortSignal,
  ): Promise<VolumeSampah> {
    return jalankan(
      'volume-sampah',
      () => buatVolumeSampah(q, satuan, limit),
      () => ({ satuan, jumlahJenis: 0, items: [] }),
      signal,
    )
  },

  trendPenjualan(
    saldo: JenisSaldo,
    signal?: AbortSignal,
  ): Promise<TrendPenjualan> {
    return jalankan(
      'trend-penjualan',
      () => buatTrend(saldo),
      () => {
        const bulan = daftarBulan()
        return {
          saldo,
          bulan,
          total: bulan.map(() => 0),
          top: [],
          totalPeriode: 0,
          bulanTerakhir: 0,
        }
      },
      signal,
    )
  },

  sampah(q: PeriodeQuery, signal?: AbortSignal): Promise<Sampah> {
    return jalankan(
      'sampah',
      () => buatSampah(q),
      () => ({ items: [] }),
      signal,
    )
  },

  bankSampah(signal?: AbortSignal): Promise<BankSampah> {
    return jalankan(
      'bank-sampah',
      () => buatBankSampah(),
      () => ({
        jumlahBank: 0,
        totalNasabah: { terdaftar: 0, aktif: 0 },
        bank: [],
      }),
      signal,
    )
  },
}
