import { create } from 'zustand'
import type { Category, Circle, GameMode, GamePhase, PairCircle } from '../types'
import { generateLevel } from '../engine/levelGen'

interface GameStore {
  phase: GamePhase
  category: Category
  mode: GameMode
  circles: Circle[]
  removedIds: Set<string>
  selectedId: string | null   // for pair mode: first selected circle
  lives: number
  score: number
  richtige: number            // mode 1 correct clicks
  paare: number               // mode 2 matched pairs
  timeElapsed: number         // seconds, counts up
  shakeId: string | null      // circle id that should play shake animation

  startLevel: (category: Category, mode: GameMode) => void
  clickCircle: (id: string) => void
  tick: () => void
  goHome: () => void
}

const INITIAL_LIVES = 3

export const useGameStore = create<GameStore>((set, get) => ({
  phase: 'home',
  category: 'laenge',
  mode: 1,
  circles: [],
  removedIds: new Set(),
  selectedId: null,
  lives: INITIAL_LIVES,
  score: 0,
  richtige: 0,
  paare: 0,
  timeElapsed: 0,
  shakeId: null,

  startLevel(category, mode) {
    set({
      phase: 'playing',
      category,
      mode,
      circles: generateLevel(category, mode),
      removedIds: new Set(),
      selectedId: null,
      lives: INITIAL_LIVES,
      score: 0,
      richtige: 0,
      paare: 0,
      timeElapsed: 0,
      shakeId: null,
    })
  },

  clickCircle(id) {
    const { circles, removedIds, selectedId, lives, richtige, paare, mode, score } = get()
    const circle = circles.find(c => c.id === id)
    if (!circle || removedIds.has(id)) return

    if (mode === 1) {
      // Sort mode: must click the circle with the smallest trueBaseValue
      const remaining = circles.filter(c => c.kind === 'sort' && !removedIds.has(c.id))
      const sorted = [...remaining].sort((a, b) =>
        (a as import('../types').SortCircle).trueBaseValue - (b as import('../types').SortCircle).trueBaseValue
      )
      const expected = sorted[0]

      if (expected && id === expected.id) {
        const newRemoved = new Set(removedIds)
        newRemoved.add(id)
        const newRichtige = richtige + 1
        const allDone = newRemoved.size === circles.length

        set({
          removedIds: newRemoved,
          richtige: newRichtige,
          score: score + 10,
          shakeId: null,
          phase: allDone ? 'result' : 'playing',
        })
      } else {
        const newLives = lives - 1
        set({ lives: newLives, shakeId: id, phase: newLives <= 0 ? 'result' : 'playing' })
      }
    } else {
      // Pair mode
      const pc = circle as PairCircle

      if (selectedId === null) {
        set({ selectedId: id, shakeId: null })
        return
      }

      if (selectedId === id) {
        set({ selectedId: null })
        return
      }

      const other = circles.find(c => c.id === selectedId) as PairCircle | undefined
      if (!other) { set({ selectedId: id }); return }

      if (other.pairId === pc.pairId) {
        const newRemoved = new Set(removedIds)
        newRemoved.add(id)
        newRemoved.add(selectedId)
        const newPaare = paare + 1
        const allDone = newRemoved.size === circles.length
        set({
          removedIds: newRemoved,
          paare: newPaare,
          score: score + 20,
          selectedId: null,
          shakeId: null,
          phase: allDone ? 'result' : 'playing',
        })
      } else {
        const newLives = lives - 1
        set({ lives: newLives, selectedId: null, shakeId: id, phase: newLives <= 0 ? 'result' : 'playing' })
      }
    }
  },

  tick() {
    if (get().phase === 'playing') {
      set(s => ({ timeElapsed: s.timeElapsed + 1 }))
    }
  },

  goHome() {
    set({ phase: 'home' })
  },
}))
