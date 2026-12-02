import { cssVars } from '../../lib/css'
import './SegmentedControl.css'

type Opsi<T extends string> = {
  nilai: T
  label: string
}

type Props<T extends string> = {
  label: string
  opsi: readonly Opsi<T>[]
  nilai: T
  onChange: (v: T) => void
  variant?: 'periode' | 'kartu'
  kolom?: number
}

export function SegmentedControl<T extends string>({
  label,
  opsi,
  nilai,
  onChange,
  variant = 'kartu',
  kolom,
}: Props<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`ds-seg ds-seg--${variant}`}
      style={cssVars({ '--seg-kolom': kolom ?? opsi.length })}
    >
      {opsi.map((o) => (
        <button
          key={o.nilai}
          type="button"
          className="ds-seg__btn"
          aria-pressed={o.nilai === nilai}
          onClick={() => onChange(o.nilai)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
