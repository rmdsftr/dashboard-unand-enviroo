import { Suspense, lazy } from 'react'
import { Footer } from './components/layout/Footer'
import { LazySection } from './components/layout/LazySection'
import { Navbar } from './components/layout/Navbar'
import { PageContainer } from './components/layout/PageContainer'
import { useRingkasanCache } from './hooks/useDashboard'
import { tanggalSingkat } from './lib/format'
import { BLOCKS } from './sections/blocks'
import { HeroTotal } from './sections/HeroTotal'
import { PageHeader } from './sections/PageHeader'
import {
  BankSampahSkeleton,
  KomposisiSkeleton,
  SampahSkeleton,
  TrendSkeleton,
  VolumeSkeleton,
} from './sections/skeletons'

const Gallery = lazy(() => import('./Gallery'))

const KomposisiBlock = BLOCKS.komposisi.Component
const VolumeBlock = BLOCKS.volume.Component
const SampahBlock = BLOCKS.sampah.Component
const TrendBlock = BLOCKS.trend.Component
const BankSampahBlock = BLOCKS['bank-sampah'].Component

function Dashboard() {
  const ringkasan = useRingkasanCache()

  return (
    <div className="page">
      <Navbar dataPer={ringkasan ? tanggalSingkat(ringkasan.dataPer) : ''} />

      <PageContainer>
        <PageHeader id="ringkasan" />
        <HeroTotal />

        <div className="page__duo">
          <LazySection
            className="page__slot page__slot--komposisi"
            fallback={<KomposisiSkeleton />}
          >
            <KomposisiBlock />
          </LazySection>

          <LazySection
            className="page__slot page__slot--volume"
            fallback={<VolumeSkeleton />}
          >
            <VolumeBlock />
          </LazySection>
        </div>

        <LazySection id="sampah" fallback={<SampahSkeleton />}>
          <SampahBlock />
        </LazySection>

        <LazySection fallback={<TrendSkeleton />}>
          <TrendBlock />
        </LazySection>

        <LazySection id="bank-sampah" fallback={<BankSampahSkeleton />}>
          <BankSampahBlock />
        </LazySection>
      </PageContainer>

      <Footer />
    </div>
  )
}

export default function App() {
  if (new URLSearchParams(window.location.search).has('gallery')) {
    return (
      <Suspense fallback={null}>
        <Gallery />
      </Suspense>
    )
  }

  return <Dashboard />
}
