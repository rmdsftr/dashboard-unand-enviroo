import { createContext, useContext } from 'react'

export const DrawGateContext = createContext(true)

export function useDrawGate(): boolean {
  return useContext(DrawGateContext)
}
