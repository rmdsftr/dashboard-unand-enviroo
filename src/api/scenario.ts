export const SKENARIO = ['normal', 'slow', 'loading', 'error', 'empty'] as const
export type Skenario = (typeof SKENARIO)[number]

export const ENDPOINT = [
  'ringkasan',
  'komposisi',
  'volume-sampah',
  'trend-penjualan',
  'sampah',
  'bank-sampah',
] as const
export type Endpoint = (typeof ENDPOINT)[number]

function isSkenario(v: string | undefined): v is Skenario {
  return v != null && (SKENARIO as readonly string[]).includes(v)
}

function baca(): { mode: Skenario; target: string | null } {
  if (typeof window === 'undefined') return { mode: 'normal', target: null }

  const raw = new URLSearchParams(window.location.search).get('mock')
  if (!raw) return { mode: 'normal', target: null }

  const [mode, target] = raw.split(':')
  return {
    mode: isSkenario(mode) ? mode : 'normal',
    target: target ?? null,
  }
}

export function skenarioUntuk(endpoint: Endpoint): Skenario {
  const { mode, target } = baca()
  if (mode === 'normal') return 'normal'
  if (target !== null && target !== endpoint) return 'normal'
  return mode
}
