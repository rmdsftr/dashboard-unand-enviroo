import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { PeriodeQuery } from '../types/api'
import {
  hitungRentang,
  isPeriodeId,
  labelRentang,
  validasiCustom,
} from '../lib/periode'
import { useIsMobile } from './useIsMobile'
import {
  PeriodeCtx,
  bacaUrlPeriode,
  tulisUrlPeriode,
} from './usePeriode'
import type { IsiPeriode, PeriodeMentah } from './usePeriode'

export function PeriodeProvider({ children }: { children: ReactNode }) {
  const [mentah, setMentah] = useState<PeriodeMentah>(bacaUrlPeriode)
  const isMobile = useIsMobile()

  useEffect(() => {
    const onPop = (): void => setMentah(bacaUrlPeriode())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search)
    const p = sp.get('periode')
    if (p !== null && !isPeriodeId(p)) {
      sp.set('periode', 'bulan')
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}?${sp.toString()}${window.location.hash}`,
      )
    }
  }, [])

  const isi = useMemo<IsiPeriode>(() => {
    const isCustom = mentah.periode === 'custom'
    const error = isCustom ? validasiCustom(mentah.dari, mentah.sampai) : null

    const calon: PeriodeQuery = {
      periode: mentah.periode,
      dari: mentah.dari || undefined,
      sampai: mentah.sampai || undefined,
    }
    const rentang = hitungRentang(calon)

    const ubah = (next: PeriodeMentah, ganti: boolean): void => {
      tulisUrlPeriode(next, ganti)
      setMentah(next)
    }

    return {
      periode: mentah.periode,
      dari: mentah.dari,
      sampai: mentah.sampai,
      isCustom,
      query: rentang ? calon : undefined,
      rentang,
      label: rentang ? labelRentang(rentang, isMobile) : '',
      error,
      setPeriode: (p) => ubah({ ...mentah, periode: p }, false),
      setDari: (v) => ubah({ ...mentah, dari: v }, true),
      setSampai: (v) => ubah({ ...mentah, sampai: v }, true),
    }
  }, [mentah, isMobile])

  return <PeriodeCtx.Provider value={isi}>{children}</PeriodeCtx.Provider>
}
