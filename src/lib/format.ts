import type { JenisSaldo, Satuan } from '../types/api'

const NF = new Intl.NumberFormat('id-ID')
const NF_1 = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 })
const NF_PAD = new Map<number, Intl.NumberFormat>()

export const BULAN_PANJANG = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const

export const BULAN_SINGKAT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
] as const

export function angka(n: number): string {
  return NF.format(n)
}

export function angkaPad(n: number, digit: number): string {
  let f = NF_PAD.get(digit)
  if (f === undefined) {
    f = new Intl.NumberFormat('id-ID', { minimumIntegerDigits: digit })
    NF_PAD.set(digit, f)
  }
  return f.format(n)
}

export function rupiah(n: number): string {
  return `Rp ${NF.format(n)}`
}

export function poin(n: number): string {
  return `${NF.format(n)} poin`
}

export function nilai(n: number, saldo: JenisSaldo): string {
  return saldo === 'rupiah' ? rupiah(n) : poin(n)
}

export function volume(n: number, satuan: Satuan): string {
  return `${NF.format(n)} ${satuan}`
}

export function persen(n: number): string {
  return `${NF_1.format(n)}%`
}

export function rasioPersen(bagian: number, total: number): number {
  if (total <= 0) return 0
  return Math.round((bagian / total) * 100)
}

export function tanggalSingkat(iso: string): string {
  const bagian = iso.split('-')
  const y = bagian[0]
  const m = bagian[1]
  const d = bagian[2]
  if (!y || !m || !d) return iso
  const bulan = BULAN_SINGKAT[Number(m) - 1]
  if (!bulan) return iso
  return `${Number(d)} ${bulan} ${y}`
}

export function labelBulan(ym: string, panjang = false): string {
  const idx = Number(ym.slice(5, 7)) - 1
  const nama = (panjang ? BULAN_PANJANG : BULAN_SINGKAT)[idx]
  return nama ?? ym
}

export function labelTick(
  n: number,
  saldo: JenisSaldo,
  compact = false,
): string {
  if (n === 0) return '0'
  const sp = compact ? '' : ' '
  if (saldo === 'rupiah') {
    if (n >= 1e6) return `${NF_1.format(n / 1e6)}${sp}jt`
    if (n >= 1e3) return `${NF_1.format(n / 1e3)}${sp}rb`
    return NF.format(n)
  }
  if (n >= 1e3) return `${NF_1.format(n / 1e3)}${sp}rb`
  return NF.format(n)
}
