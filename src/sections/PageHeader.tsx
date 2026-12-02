import { SegmentedControl } from '../components/ui/SegmentedControl'
import { usePeriode } from '../hooks/usePeriode'
import type { PeriodeId } from '../types/api'
import './PageHeader.css'

const OPSI: { nilai: PeriodeId; label: string }[] = [
  { nilai: 'bulan', label: 'Bulan ini' },
  { nilai: '3bulan', label: '3 bulan' },
  { nilai: 'tahun', label: 'Tahun ini' },
  { nilai: 'custom', label: 'Custom' },
]

type PageHeaderProps = {
  id?: string
}

export function PageHeader({ id }: PageHeaderProps) {
  const {
    periode,
    setPeriode,
    isCustom,
    dari,
    sampai,
    setDari,
    setSampai,
    label,
    error,
  } = usePeriode()

  return (
    <header className="ds-head" id={id}>
      <div className="ds-head__judul">
        <span className="ds-head__eyebrow">Dashboard</span>
        <h1 className="ds-head__h1">Pengelolaan Sampah Anorganik Kampus</h1>
        <p className="ds-head__sub">Gabungan 2 bank sampah kampus · {label}</p>
      </div>

      <div className="ds-head__filter">
        <SegmentedControl
          label="Periode"
          variant="periode"
          kolom={4}
          nilai={periode}
          onChange={setPeriode}
          opsi={OPSI}
        />

        {isCustom && (
          <div className="ds-head__tanggal">
            <label className="ds-head__tgl">
              Dari
              <input
                type="date"
                className="ds-head__input"
                value={dari}
                max={sampai || undefined}
                aria-invalid={error !== null}
                aria-describedby={error !== null ? 'periode-error' : undefined}
                onChange={(e) => setDari(e.target.value)}
              />
            </label>
            <label className="ds-head__tgl">
              Sampai
              <input
                type="date"
                className="ds-head__input"
                value={sampai}
                min={dari || undefined}
                aria-invalid={error !== null}
                aria-describedby={error !== null ? 'periode-error' : undefined}
                onChange={(e) => setSampai(e.target.value)}
              />
            </label>
          </div>
        )}

        {error !== null && (
          <p className="ds-head__error" id="periode-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </header>
  )
}
