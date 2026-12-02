export type SectionId = 'ringkasan' | 'sampah' | 'bank-sampah'

export type Section = {
  id: SectionId
  label: string
}

export const SECTIONS: readonly Section[] = [
  { id: 'ringkasan', label: 'Ringkasan' },
  { id: 'sampah', label: 'Sampah' },
  { id: 'bank-sampah', label: 'Bank Sampah' },
]

export function hrefFor(id: SectionId): string {
  return `#${id}`
}
