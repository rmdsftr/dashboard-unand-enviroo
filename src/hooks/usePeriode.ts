import { createContext, useContext } from 'react'
import type { PeriodeId, PeriodeQuery, Rentang } from '../types/api'
import { isPeriodeId } from '../lib/periode'

export type IsiPeriode = {
  periode: PeriodeId
  dari: string
  sampai: string
  isCustom: boolean
  query: PeriodeQuery | undefined
  rentang: Rentang | null
  label: string
  error: string | null
  setPeriode: (p: PeriodeId) => void
  setDari: (v: string) => void
  setSampai: (v: string) => void
}

export type PeriodeMentah = {
  periode: PeriodeId
  dari: string
  sampai: string
}

export const PeriodeCtx = createContext<IsiPeriode | null>(null)

export function usePeriode(): IsiPeriode {
  const v = useContext(PeriodeCtx)
  if (v === null) {
    throw new Error('usePeriode harus dipakai di dalam <PeriodeProvider>')
  }
  return v
}

export function bacaUrlPeriode(): PeriodeMentah {
  const sp = new URLSearchParams(window.location.search)
  const p = sp.get('periode')
  return {
    periode: isPeriodeId(p) ? p : 'bulan',
    dari: sp.get('dari') ?? '',
    sampai: sp.get('sampai') ?? '',
  }
}

export function tulisUrlPeriode(s: PeriodeMentah, ganti: boolean): void {
  const sp = new URLSearchParams(window.location.search)
  sp.set('periode', s.periode)

  if (s.periode === 'custom') {
    if (s.dari) sp.set('dari', s.dari)
    else sp.delete('dari')
    if (s.sampai) sp.set('sampai', s.sampai)
    else sp.delete('sampai')
  } else {
    sp.delete('dari')
    sp.delete('sampai')
  }

  const url = `${window.location.pathname}?${sp.toString()}${window.location.hash}`
  if (ganti) window.history.replaceState(null, '', url)
  else window.history.pushState(null, '', url)
}
