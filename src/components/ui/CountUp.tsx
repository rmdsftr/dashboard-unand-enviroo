import { useCountUp } from '../../hooks/useCountUp'
import { angkaPad } from '../../lib/format'

type Props = {
  value: number
}

export function CountUp({ value }: Props) {
  const shown = useCountUp(value)
  const digits = String(Math.trunc(Math.max(value, 0))).length
  return <>{angkaPad(shown, digits)}</>
}
