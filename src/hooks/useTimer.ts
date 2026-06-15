import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'

export function useTimer() {
  const phase = useGameStore(s => s.phase)
  const tick = useGameStore(s => s.tick)

  useEffect(() => {
    if (phase !== 'playing') return
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [phase, tick])
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}
