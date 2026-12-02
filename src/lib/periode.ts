import { PERIODE_IDS } from '../types/api'
import type { PeriodeId, PeriodeQuery, Rentang } from '../types/api'
import { BULAN_PANJANG, BULAN_SINGKAT } from './format'

const ISO = /^\d{4}-\d{2}-\d{2}$/

type Bagian = { y: number; m: number; d: number }

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

function susun(y: number, m: number, d: number): string {
  return `${y}-${pad(m)}-${pad(d)}`
}

export function pecahTanggal(iso: string): Bagian | null {
  if (!ISO.test(iso)) return null
  const y = Number(iso.slice(0, 4))
  const m = Number(iso.slice(5, 7))
  const d = Number(iso.slice(8, 10))
  if (m < 1 || m > 12 || d < 1) return null
  const akhirBulan = new Date(Date.UTC(y, m, 0)).getUTCDate()
  if (d > akhirBulan) return null
  return { y, m, d }
}

export function hariIniJakarta(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

export function isPeriodeId(v: string | null | undefined): v is PeriodeId {
  return v != null && (PERIODE_IDS as readonly string[]).includes(v)
}

export function validasiCustom(dari: string, sampai: string): string | null {
  if (!dari || !sampai) return null
  if (!pecahTanggal(dari) || !pecahTanggal(sampai)) return 'Tanggal tidak valid.'
  if (dari > sampai) return 'Tanggal mulai harus lebih awal dari tanggal akhir.'
  return null
}

export function hitungRentang(
  q: PeriodeQuery,
  hariIni: string = hariIniJakarta(),
): Rentang | null {
  const kini = pecahTanggal(hariIni)
  if (!kini) return null

  switch (q.periode) {
    case 'bulan':
      return { dari: susun(kini.y, kini.m, 1), sampai: hariIni }
    case '3bulan': {
      const mundur = kini.m - 2
      const y = mundur <= 0 ? kini.y - 1 : kini.y
      const m = mundur <= 0 ? mundur + 12 : mundur
      return { dari: susun(y, m, 1), sampai: hariIni }
    }
    case 'tahun':
      return { dari: susun(kini.y, 1, 1), sampai: hariIni }
    case 'custom': {
      const dari = q.dari ?? ''
      const sampai = q.sampai ?? ''
      if (!dari || !sampai) return null
      if (validasiCustom(dari, sampai) !== null) return null
      return { dari, sampai }
    }
  }
}

export function labelRentang(r: Rentang, compact = false): string {
  const a = pecahTanggal(r.dari)
  const b = pecahTanggal(r.sampai)
  if (!a || !b) return `${r.dari} – ${r.sampai}`

  const nama = compact ? BULAN_SINGKAT : BULAN_PANJANG
  const bulanA = nama[a.m - 1] ?? ''
  const bulanB = nama[b.m - 1] ?? ''

  if (a.y === b.y && a.m === b.m) {
    return `${a.d}–${b.d} ${bulanB} ${b.y}`
  }
  if (a.y === b.y) {
    return `${a.d} ${bulanA} – ${b.d} ${bulanB} ${b.y}`
  }
  return `${a.d} ${bulanA} ${a.y} – ${b.d} ${bulanB} ${b.y}`
}

export function jumlahHari(r: Rentang): number {
  const a = pecahTanggal(r.dari)
  const b = pecahTanggal(r.sampai)
  if (!a || !b) return 0
  const ms = Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)
  return Math.floor(ms / 86_400_000) + 1
}
