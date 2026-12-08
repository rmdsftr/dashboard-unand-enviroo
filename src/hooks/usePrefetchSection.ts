import { useQueryClient } from '@tanstack/react-query'
import { BLOCKS } from '../sections/blocks'
import type { BlockId } from '../sections/blocks'
import type { SectionId } from '../lib/sections'
import { usePeriode } from './usePeriode'

const TARGETS: Record<SectionId, BlockId[]> = {
  ringkasan: ['komposisi', 'volume'],
  sampah: ['sampah'],
  'bank-sampah': ['bank-sampah'],
}

export function usePrefetchSection(): (id: SectionId) => void {
  const qc = useQueryClient()
  const { query } = usePeriode()

  return (id) => {
    for (const blockId of TARGETS[id]) {
      const block = BLOCKS[blockId]
      void block.load().catch(() => {})
      block.prefetch(qc, query)
    }
  }
}
