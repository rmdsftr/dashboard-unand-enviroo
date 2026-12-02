import { useEffect, useState } from 'react'
import logoUnand from '../../assets/logo-unand.webp'
import { SECTIONS, hrefFor } from '../../lib/sections'
import type { Section } from '../../lib/sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useIsMobile } from '../../hooks/useIsMobile'
import { usePrefetchSection } from '../../hooks/usePrefetchSection'
import { ClockIcon, CloseIcon, MenuIcon } from '../ui/icons'
import './Navbar.css'

type NavbarProps = {
  dataPer: string
}

function Brand() {
  return (
    <a className="navbar__brand" href={hrefFor('ringkasan')}>
      <img
        className="navbar__logo"
        src={logoUnand}
        alt=""
        width={132}
        height={160}
      />
      <span className="navbar__brand-name">Universitas Andalas</span>
    </a>
  )
}

function DataPer({ dataPer, drawer }: { dataPer: string; drawer?: boolean }) {
  if (!dataPer) return null
  return (
    <span
      className={
        drawer ? 'navbar__meta navbar__meta--drawer' : 'navbar__meta'
      }
    >
      {!drawer && <ClockIcon size={16} />}
      Data per {dataPer}
    </span>
  )
}

export function Navbar({ dataPer }: NavbarProps) {
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(false)
  const aktif = useActiveSection()
  const hangatkan = usePrefetchSection()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function link(s: Section) {
    const isActive = s.id === aktif
    return (
      <a
        key={s.id}
        className={
          isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
        }
        href={hrefFor(s.id)}
        aria-current={isActive ? 'page' : undefined}
        onMouseEnter={() => hangatkan(s.id)}
        onFocus={() => hangatkan(s.id)}
        onClick={() => setOpen(false)}
      >
        {s.label}
      </a>
    )
  }

  if (isMobile) {
    return (
      <div className="navbar">
        <nav className="navbar__nav" aria-label="Utama">
          <div className="navbar__bar">
            <Brand />
            <button
              type="button"
              className="navbar__burger"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
          {open && (
            <div className="navbar__drawer">
              {SECTIONS.map(link)}
              <DataPer dataPer={dataPer} drawer />
            </div>
          )}
        </nav>
      </div>
    )
  }

  return (
    <div className="navbar">
      <nav className="navbar__inner" aria-label="Utama">
        <Brand />
        <div className="navbar__menu">{SECTIONS.map(link)}</div>
        <DataPer dataPer={dataPer} />
      </nav>
    </div>
  )
}
