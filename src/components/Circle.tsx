import { useEffect, useState } from 'react'
import type { Circle as CircleType } from '../types'
import { useGameStore } from '../store/gameStore'

interface Props {
  circle: CircleType
  x: number
  y: number
  size: number
}

const EMOJI_MAP: Record<string, string> = {
  'Länge': '📏', 'Masse': '⚖️', 'Fläche': '🟦', 'Volumen': '📦', 'Flüssigkeit': '💧',
}

export function CircleItem({ circle, x, y, size }: Props) {
  const { removedIds, selectedId, shakeId, clickCircle } = useGameStore(s => ({
    removedIds: s.removedIds,
    selectedId: s.selectedId,
    shakeId: s.shakeId,
    clickCircle: s.clickCircle,
  }))

  const [mounted, setMounted] = useState(false)
  const [shaking, setShaking] = useState(false)

  const isRemoved = removedIds.has(circle.id)
  const isSelected = selectedId === circle.id

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (shakeId === circle.id) {
      setShaking(true)
      const t = setTimeout(() => setShaking(false), 450)
      return () => clearTimeout(t)
    }
  }, [shakeId, circle.id])

  if (isRemoved) {
    return (
      <div
        className="absolute flex items-center justify-center rounded-full animate-fade-out pointer-events-none"
        style={{ left: x, top: y, width: size, height: size, transform: 'translate(-50%, -50%)' }}
      />
    )
  }

  let emoji = '🔢'
  if (circle.kind === 'pair' && circle.isCategory) {
    emoji = EMOJI_MAP[circle.displayLabel] ?? '📋'
  }

  const fontSize = size < 80 ? 'text-xs' : 'text-sm'

  return (
    <button
      onClick={() => clickCircle(circle.id)}
      className={[
        'absolute flex flex-col items-center justify-center rounded-full',
        'bg-gray-800 text-white shadow-lg cursor-pointer select-none',
        'hover:bg-gray-700 active:scale-95 transition-all duration-150',
        isSelected ? 'ring-4 ring-yellow-400 ring-offset-2 bg-gray-600' : '',
        shaking ? 'animate-shake' : '',
        mounted ? 'animate-pop-in' : 'opacity-0',
      ].filter(Boolean).join(' ')}
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        transform: 'translate(-50%, -50%)',
      }}
      aria-label={circle.displayLabel}
    >
      <span className="text-lg leading-none">{emoji}</span>
      <span className={`${fontSize} font-bold mt-0.5 leading-tight text-center px-1`}>
        {circle.displayLabel}
      </span>
    </button>
  )
}
