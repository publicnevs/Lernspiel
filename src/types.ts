export type Category = 'laenge' | 'masse' | 'flaeche' | 'volumen' | 'fluessigkeit'
export type GameMode = 1 | 2
export type GamePhase = 'home' | 'playing' | 'result'

export interface Unit {
  id: string
  label: string
  baseValue: number  // value expressed in the category's base unit
}

export interface SortCircle {
  kind: 'sort'
  id: string
  displayLabel: string  // e.g. "690 mm"
  trueBaseValue: number
}

export interface PairCircle {
  kind: 'pair'
  id: string
  displayLabel: string  // either a category name or a value string
  pairId: string        // both circles in a pair share the same pairId
  isCategory: boolean   // true = left side (category name), false = right side (value)
}

export type Circle = SortCircle | PairCircle
