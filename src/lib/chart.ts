export const VB_W = 1000
export const VB_H = 300
export const VIEWBOX = `0 0 ${VB_W} ${VB_H}`

export type SkalaY = {
  step: number
  niceMax: number
  nilai: number[]
}

export function skalaY(maxV: number): SkalaY {
  if (!(maxV > 0)) return { step: 1, niceMax: 1, nilai: [0] }

  const pow = Math.pow(10, Math.floor(Math.log10(maxV)))
  const step =
    [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => maxV / s <= 5) ?? pow * 10
  const niceMax = Math.ceil(maxV / step) * step

  const nilai: number[] = []
  for (let i = 0; i * step <= niceMax + 1e-9; i++) nilai.push(i * step)

  return { step, niceMax, nilai }
}

export function xPersen(i: number, n: number): number {
  if (n <= 1) return 0
  return (i / (n - 1)) * 100
}

export function yPersen(v: number, niceMax: number): number {
  if (niceMax <= 0) return 100
  return 100 - (v / niceMax) * 100
}

export function pathGaris(vals: number[], niceMax: number): string {
  const n = vals.length
  if (n === 0) return ''

  const y = (v: number): number =>
    VB_H - (niceMax > 0 ? (v / niceMax) * VB_H : 0)

  if (n === 1) {
    const y0 = y(vals[0] ?? 0)
    return `M0 ${y0} L0 ${y0}`
  }

  const dx = VB_W / (n - 1)
  return vals
    .map((v, i) => `${i === 0 ? 'M' : 'L'}${i * dx} ${y(v)}`)
    .join(' ')
}

export const JUMLAH_PALET = 5

export function seri(i: number): number {
  return Math.min(i, JUMLAH_PALET - 1) + 1
}

export function stopDonut(volume: number[]): string {
  const total = volume.reduce((s, v) => s + v, 0)
  if (total <= 0) return 'var(--donut-5) 0% 100%'

  let acc = 0
  return volume
    .map((v, i) => {
      const dari = acc
      acc += (v / total) * 100
      return `var(--donut-${seri(i)}) ${dari}% ${acc}%`
    })
    .join(', ')
}
