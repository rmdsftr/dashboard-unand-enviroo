import { useCountUp } from '../../hooks/useCountUp'
import { useDrawGate } from '../../hooks/useDrawGate'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { angkaPad } from '../../lib/format'

type Props = {
  value: number
}

export function CountUp({ value }: Props) {
  const drawn = useDrawGate()
  const still = useReducedMotion()
  const shown = useCountUp(drawn || still ? value : 0, 0)
  const digits = String(Math.trunc(Math.max(value, 0))).length
  return <>{angkaPad(shown, digits)}</>
}
