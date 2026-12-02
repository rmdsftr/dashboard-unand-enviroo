import { Card } from '../components/ui/Card'
import { Skeleton, SkeletonBaris } from '../components/ui/states'
import { useIsMobile } from '../hooks/useIsMobile'
import { cssVars } from '../lib/css'
import './skeletons.css'

function CaptionSkeleton({ lebar }: { lebar: string }) {
  return <span className="sk-caption" style={cssVars({ '--sk-w': lebar })} />
}

function SegSkeleton({ lebar }: { lebar: string }) {
  return <Skeleton lebar={lebar} tinggi="calc(var(--pill-h) + var(--sp-2))" />
}

export function KomposisiBody() {
  return (
    <>
      <Skeleton
        tinggi="var(--donut-size)"
        lebar="var(--donut-size)"
        radius="50%"
      />
      <SkeletonBaris jumlah={5} />
    </>
  )
}

export function VolumeBody() {
  return <SkeletonBaris jumlah={10} />
}

export function SampahBody() {
  const isMobile = useIsMobile()
  return (
    <>
      <SkeletonBaris jumlah={isMobile ? 5 : 10} />
      <Skeleton tinggi="var(--page-btn)" />
    </>
  )
}

export function TrendBody() {
  return (
    <>
      <div className="sk-ringkas">
        {[0, 1].map((i) => (
          <div className="sk-ringkas__box" key={i}>
            <Skeleton lebar="70%" tinggi="var(--fs-trend-label)" />
            <Skeleton lebar="45%" tinggi="var(--fs-trend-num)" />
          </div>
        ))}
      </div>
      <Skeleton tinggi="var(--chart-h)" radius="var(--panel-r)" />
    </>
  )
}

export function BankSampahBody() {
  return (
    <div className="sk-panels">
      <Skeleton tinggi="220px" radius="var(--panel-r)" />
      <Skeleton tinggi="220px" radius="var(--panel-r)" />
      <Skeleton tinggi="220px" radius="var(--panel-r)" />
    </div>
  )
}

export function DuoSkeleton() {
  return (
    <div className="page__duo">
      <Card
        judul="Komposisi per kategori"
        caption="Sampah bersatuan kg"
        className="ds-komposisi"
        state="loading"
        skeleton={<KomposisiBody />}
      />

      <Card
        judul="Volume per sampah"
        caption={<CaptionSkeleton lebar="240px" />}
        className="ds-volume"
        state="loading"
        aksi={<SegSkeleton lebar="150px" />}
        skeleton={<VolumeBody />}
      />
    </div>
  )
}

export function SampahSkeleton() {
  return (
    <Card
      judul="Detail sampah"
      caption={<CaptionSkeleton lebar="260px" />}
      state="loading"
      aksi={
        <div className="sk-cari">
          <Skeleton tinggi="var(--input-h)" />
        </div>
      }
      skeleton={<SampahBody />}
    />
  )
}

export function TrendSkeleton() {
  return (
    <Card
      judul="Trend penjualan ke pengepul"
      caption={<CaptionSkeleton lebar="220px" />}
      state="loading"
      aksi={
        <div className="sk-aksi">
          <SegSkeleton lebar="130px" />
          <SegSkeleton lebar="140px" />
        </div>
      }
      skeleton={<TrendBody />}
    />
  )
}

export function BankSampahSkeleton() {
  return (
    <Card
      judul="Bank sampah & nasabah"
      caption="Nasabah aktif mengikuti status akun"
      state="loading"
      skeleton={<BankSampahBody />}
    />
  )
}
