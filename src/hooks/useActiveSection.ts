import { useEffect, useState } from 'react'
import { SECTIONS } from '../lib/sections'
import type { SectionId } from '../lib/sections'

const NAV_FALLBACK = 56

export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>(SECTIONS[0].id)

  useEffect(() => {
    let frame = 0

    function compute(): SectionId {
      const nav = document.querySelector('.navbar')
      const line = (nav?.getBoundingClientRect().height ?? NAV_FALLBACK) + 1

      const ada = SECTIONS.filter((s) => document.getElementById(s.id) !== null)
      if (ada.length === 0) return SECTIONS[0].id

      const dasar =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      if (dasar) return ada[ada.length - 1].id

      let hasil = ada[0].id
      for (const s of ada) {
        const el = document.getElementById(s.id)
        if (el !== null && el.getBoundingClientRect().top <= line) hasil = s.id
      }
      return hasil
    }

    function onScroll(): void {
      if (frame !== 0) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        setActive(compute())
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return active
}
