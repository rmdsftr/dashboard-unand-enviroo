import { SATUAN } from '../types/api'
import type {
  BankSampah,
  JenisSaldo,
  Komposisi,
  PeriodeQuery,
  Ringkasan,
  Sampah,
  SampahItem,
  Satuan,
  TrendPenjualan,
  VolumeSampah,
} from '../types/api'
import {
  hariIniJakarta,
  hitungRentang,
  jumlahHari,
  pecahTanggal,
} from '../lib/periode'
import { BANK_SAMPAH, KURVA_BULAN, SUMBER_SAMPAH } from './fixtures'

function total(ns: number[]): number {
  return ns.reduce((s, v) => s + v, 0)
}

function bulanBerjalan(hariIni: string): number {
  return pecahTanggal(hariIni)?.m ?? 12
}

export function faktorBulan(hariIni: string = hariIniJakarta()): number[] {
  const potong = KURVA_BULAN.slice(0, bulanBerjalan(hariIni))
  const akhir = potong[potong.length - 1] ?? 1
  return potong.map((v) => v / akhir)
}

export function daftarBulan(hariIni: string = hariIniJakarta()): string[] {
  const kini = pecahTanggal(hariIni)
  const tahun = kini?.y ?? new Date().getUTCFullYear()
  const n = bulanBerjalan(hariIni)
  return Array.from(
    { length: n },
    (_, i) => `${tahun}-${String(i + 1).padStart(2, '0')}`,
  )
}

function skalaPeriode(q: PeriodeQuery, hariIni: string): number {
  const f = faktorBulan(hariIni)
  switch (q.periode) {
    case 'bulan':
      return 1
    case '3bulan':
      return total(f.slice(-3))
    case 'tahun':
      return total(f)
    case 'custom': {
      const rentang = hitungRentang(q, hariIni)
      const bulanIni = hitungRentang({ periode: 'bulan' }, hariIni)
      if (!rentang || !bulanIni) return 0
      const pembagi = jumlahHari(bulanIni)
      return pembagi > 0 ? jumlahHari(rentang) / pembagi : 0
    }
  }
}

function baris(q: PeriodeQuery, hariIni: string): SampahItem[] {
  const s = skalaPeriode(q, hariIni)
  if (s <= 0) return []
  return SUMBER_SAMPAH.map((it) => ({
    ...it,
    volume: Math.round(it.volume * s),
    totalPenjualan: Math.round(it.totalPenjualan * s),
  }))
}

export function buatRingkasan(
  q: PeriodeQuery,
  hariIni: string = hariIniJakarta(),
): Ringkasan {
  const rows = baris(q, hariIni)
  const rentang = hitungRentang(q, hariIni) ?? { dari: hariIni, sampai: hariIni }

  const perSatuan = SATUAN.map((satuan) => {
    const f = rows.filter((r) => r.satuan === satuan)
    return {
      satuan,
      volume: total(f.map((r) => r.volume)),
      jumlahJenis: f.length,
    }
  }).filter((s) => s.jumlahJenis > 0)

  return {
    periode: rentang,
    dataPer: hariIni,
    perSatuan,
    jumlahJenis: rows.length,
  }
}

export function buatKomposisi(
  q: PeriodeQuery,
  hariIni: string = hariIniJakarta(),
): Komposisi {
  const kg = baris(q, hariIni).filter((r) => r.satuan === 'kg')

  const per = new Map<string, number>()
  for (const r of kg) per.set(r.kategori, (per.get(r.kategori) ?? 0) + r.volume)

  const kategori = [...per]
    .map(([nama, volume]) => ({ nama, volume }))
    .sort((a, b) => b.volume - a.volume)

  return {
    satuan: 'kg',
    total: total(kategori.map((k) => k.volume)),
    kategori,
  }
}

export function buatVolumeSampah(
  q: PeriodeQuery,
  satuan: Satuan,
  limit: number,
  hariIni: string = hariIniJakarta(),
): VolumeSampah {
  const f = baris(q, hariIni)
    .filter((r) => r.satuan === satuan)
    .sort((a, b) => b.volume - a.volume)

  const dipotong = limit > 0 ? f.slice(0, limit) : f

  return {
    satuan,
    jumlahJenis: f.length,
    items: dipotong.map((r) => ({
      masterSampahId: r.masterSampahId,
      nama: r.nama,
      volume: r.volume,
    })),
  }
}

export function buatTrend(
  saldo: JenisSaldo,
  hariIni: string = hariIniJakarta(),
): TrendPenjualan {
  const f = faktorBulan(hariIni)
  const bulan = daftarBulan(hariIni)
  const akhir = f.length - 1

  const pool = SUMBER_SAMPAH.filter((it) => it.jenisSaldo === saldo)
  const dasar = total(pool.map((it) => it.totalPenjualan))

  const kelipatan = saldo === 'rupiah' ? 5000 : 10
  const bulatkan = (v: number): number =>
    Math.round(v / kelipatan) * kelipatan

  const totalPerBulan = f.map((x) => bulatkan(dasar * x))

  const top = [...pool]
    .sort((a, b) => b.totalPenjualan - a.totalPenjualan)
    .slice(0, 5)
    .map((it, k) => ({
      masterSampahId: it.masterSampahId,
      nama: it.nama,
      nilai: f.map((x, m) =>
        m === akhir
          ? it.totalPenjualan
          : bulatkan(
              it.totalPenjualan * x * (1 + ((((m * 7 + k * 3) % 5) - 2) * 0.05)),
            ),
      ),
    }))

  return {
    saldo,
    bulan,
    total: totalPerBulan,
    top,
    totalPeriode: total(totalPerBulan),
    bulanTerakhir: dasar,
  }
}

export function buatSampah(
  q: PeriodeQuery,
  hariIni: string = hariIniJakarta(),
): Sampah {
  return { items: baris(q, hariIni) }
}

export function buatBankSampah(): BankSampah {
  return BANK_SAMPAH
}
