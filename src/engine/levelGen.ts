import type { Category, Circle, GameMode, PairCircle, SortCircle } from '../types'
import { CATEGORY_LABELS, UNITS } from './units'

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function formatValue(value: number): string {
  if (Number.isInteger(value)) return String(value)
  // At most 2 decimal places, trimming trailing zeros
  return parseFloat(value.toFixed(2)).toString()
}

export function generateSortLevel(category: Category): SortCircle[] {
  const units = UNITS[category]
  const circles: SortCircle[] = []
  const usedBaseValues = new Set<number>()

  // Generate exactly 10 unique circles across all available units
  let attempts = 0
  while (circles.length < 10 && attempts < 500) {
    attempts++
    const unit = units[randomInt(0, units.length - 1)]
    const value = randomInt(1, 999)
    const baseValue = value * unit.baseValue

    if (usedBaseValues.has(baseValue)) continue
    usedBaseValues.add(baseValue)

    circles.push({
      kind: 'sort',
      id: `sort-${circles.length}`,
      displayLabel: `${formatValue(value)} ${unit.label}`,
      trueBaseValue: baseValue,
    })
  }

  return circles
}

export function generatePairLevel(categories: Category[]): PairCircle[] {
  const circles: PairCircle[] = []

  // Pick 5 distinct categories (or fewer if not enough categories)
  const shuffled = [...categories].sort(() => Math.random() - 0.5)
  const chosen = shuffled.slice(0, Math.min(5, shuffled.length))

  chosen.forEach((cat, i) => {
    const units = UNITS[cat]
    const unit = units[randomInt(0, units.length - 1)]
    const value = randomInt(1, 999)
    const pairId = `pair-${i}`

    circles.push({
      kind: 'pair',
      id: `cat-${i}`,
      displayLabel: CATEGORY_LABELS[cat],
      pairId,
      isCategory: true,
    })
    circles.push({
      kind: 'pair',
      id: `val-${i}`,
      displayLabel: `${formatValue(value)} ${unit.label}`,
      pairId,
      isCategory: false,
    })
  })

  return circles
}

export function generateLevel(category: Category, mode: GameMode): Circle[] {
  if (mode === 1) {
    return generateSortLevel(category)
  }
  // Mode 2: use all categories for pair matching
  const allCategories: Category[] = ['laenge', 'masse', 'flaeche', 'volumen', 'fluessigkeit']
  return generatePairLevel(allCategories)
}
