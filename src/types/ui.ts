export const CARD_STATE = ['idle', 'loading', 'error', 'empty', 'ready'] as const
export type CardState = (typeof CARD_STATE)[number]
