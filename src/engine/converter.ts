import type { Unit } from '../types'

export function convert(value: number, from: Unit, to: Unit): number {
  return (value * from.baseValue) / to.baseValue
}
