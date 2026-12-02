import { ChevronLeftIcon, ChevronRightIcon } from './icons'
import './Pagination.css'

type Props = {
  halaman: number
  jumlahHalaman: number
  onPilih: (halaman: number) => void
  info: string
  compact?: boolean
}

export function Pagination({
  halaman,
  jumlahHalaman,
  onPilih,
  info,
  compact = false,
}: Props) {
  const diAwal = halaman <= 0
  const diAkhir = halaman >= jumlahHalaman - 1

  return (
    <div className="ds-pager">
      <span className="ds-pager__info">{info}</span>

      <div className="ds-pager__nav">
        <button
          type="button"
          className="ds-pager__btn"
          aria-label="Halaman sebelumnya"
          disabled={diAwal}
          onClick={() => onPilih(halaman - 1)}
        >
          <ChevronLeftIcon size={18} />
        </button>

        {compact ? (
          <span className="ds-pager__posisi num" aria-live="polite">
            <span aria-hidden="true">
              {halaman + 1}/{jumlahHalaman}
            </span>
            <span className="sr-only">
              Halaman {halaman + 1} dari {jumlahHalaman}
            </span>
          </span>
        ) : (
          Array.from({ length: jumlahHalaman }, (_, i) => (
            <button
              key={i}
              type="button"
              className="ds-pager__btn ds-pager__btn--nomor"
              aria-label={`Halaman ${i + 1}`}
              aria-current={i === halaman ? 'page' : undefined}
              onClick={() => onPilih(i)}
            >
              {i + 1}
            </button>
          ))
        )}

        <button
          type="button"
          className="ds-pager__btn"
          aria-label="Halaman berikutnya"
          disabled={diAkhir}
          onClick={() => onPilih(halaman + 1)}
        >
          <ChevronRightIcon size={18} />
        </button>
      </div>
    </div>
  )
}
