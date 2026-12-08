import { Card } from '../components/ui/Card'
import { CountUp } from '../components/ui/CountUp'
import { BuildingIcon } from '../components/ui/icons'
import { statusKartu, useBankSampah } from '../hooks/useDashboard'
import { cssVars } from '../lib/css'
import { angka, rasioPersen } from '../lib/format'
import type { BankItem } from '../types/api'
import { BankSampahBody } from './skeletons'
import './BankSampah.css'

function PanelBank({ bank, seri }: { bank: BankItem; seri: 1 | 2 }) {
  const persen = rasioPersen(bank.aktif, bank.terdaftar)

  return (
    <div className="ds-bank__panel" data-seri={seri}>
      <div className="ds-bank__kepala">
        <span className="ds-bank__ikon" aria-hidden="true">
          <BuildingIcon size={22} />
        </span>
        <h3 className="ds-bank__nama">{bank.nama}</h3>
      </div>

      <div className="ds-bank__kotak">
        <div className="ds-bank__stat">
          <span className="ds-bank__stat-label">Terdaftar</span>
          <span className="ds-bank__stat-angka num">
            <CountUp value={bank.terdaftar} />
          </span>
        </div>
        <div className="ds-bank__stat">
          <span className="ds-bank__stat-label">Aktif</span>
          <span className="ds-bank__stat-angka num">
            <CountUp value={bank.aktif} />
          </span>
        </div>
      </div>

      <div className="ds-bank__meter">
        <div className="ds-bank__meter-teks">
          <span>Nasabah aktif</span>
          <span className="ds-bank__meter-persen num">
            <CountUp value={persen} />%
          </span>
        </div>
        <div className="ds-bank__track" aria-hidden="true">
          <div
            className="ds-bank__isi"
            style={cssVars({ '--meter': `${persen}%` })}
          />
        </div>
      </div>
    </div>
  )
}

export function BankSampah() {
  const q = useBankSampah()
  const data = q.data
  const bank = data?.bank ?? []
  const state = statusKartu(q, bank.length === 0)

  const terdaftar = data?.totalNasabah.terdaftar ?? 0
  const aktif = data?.totalNasabah.aktif ?? 0
  const persen = rasioPersen(aktif, terdaftar)

  return (
    <Card
      judul="Bank sampah & nasabah"
      caption="Nasabah aktif mengikuti status akun"
      state={state}
      onCobaLagi={q.refetch}
      pesanGagal="Gagal memuat data bank sampah."
      skeleton={<BankSampahBody />}
    >
      <div className="ds-bank__panels">
        <div className="ds-bank__panel ds-bank__panel--total">
          <div className="ds-bank__kepala">
            <span className="ds-bank__kepala-label">Bank sampah kampus</span>
            <span className="ds-bank__lingkaran num">
              {angka(data?.jumlahBank ?? 0)}
            </span>
          </div>

          <div className="ds-bank__total">
            <span className="ds-bank__kepala-label">Total nasabah</span>
            <div className="ds-bank__total-angka">
              <span className="ds-bank__besar num">
                <CountUp value={terdaftar} />
              </span>
              <span className="ds-bank__besar-unit">terdaftar</span>
            </div>
          </div>

          <div className="ds-bank__meter">
            <div className="ds-bank__meter-teks">
              <span>
                <span className="ds-bank__aktif num">
                  <CountUp value={aktif} />
                </span>{' '}
                aktif
              </span>
              <span className="ds-bank__meter-persen num">
                <CountUp value={persen} />%
              </span>
            </div>
            <div className="ds-bank__track" aria-hidden="true">
              <div
                className="ds-bank__isi"
                style={cssVars({ '--meter': `${persen}%` })}
              />
            </div>
          </div>
        </div>

        {bank.map((b, i) => (
          <PanelBank key={b.kode} bank={b} seri={i === 0 ? 1 : 2} />
        ))}
      </div>
    </Card>
  )
}
