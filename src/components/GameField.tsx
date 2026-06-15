import { useRef, useEffect, useState } from 'react'
import type { Circle } from '../types'
import { CircleItem } from './Circle'

const CIRCLE_SIZE = 90
const PADDING = 12

interface PlacedCircle {
  circle: Circle
  x: number
  y: number
}

function placeCircles(circles: Circle[], fieldW: number, fieldH: number): PlacedCircle[] {
  const placed: PlacedCircle[] = []
  const minDist = CIRCLE_SIZE + PADDING

  for (const circle of circles) {
    let x = 0
    let y = 0
    let found = false

    for (let attempt = 0; attempt < 200; attempt++) {
      const cx = CIRCLE_SIZE / 2 + Math.random() * (fieldW - CIRCLE_SIZE)
      const cy = CIRCLE_SIZE / 2 + Math.random() * (fieldH - CIRCLE_SIZE)

      const clash = placed.some(p => {
        const dx = p.x - cx
        const dy = p.y - cy
        return Math.sqrt(dx * dx + dy * dy) < minDist
      })

      if (!clash) {
        x = cx
        y = cy
        found = true
        break
      }
    }

    if (!found) {
      // Grid fallback
      const col = placed.length % 5
      const row = Math.floor(placed.length / 5)
      x = CIRCLE_SIZE / 2 + col * (CIRCLE_SIZE + PADDING)
      y = CIRCLE_SIZE / 2 + row * (CIRCLE_SIZE + PADDING)
    }

    placed.push({ circle, x, y })
  }

  return placed
}

interface Props {
  circles: Circle[]
}

export function GameField({ circles }: Props) {
  const fieldRef = useRef<HTMLDivElement>(null)
  const [placed, setPlaced] = useState<PlacedCircle[]>([])
  const [dims, setDims] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const el = fieldRef.current
    if (!el) return
    const observer = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect
      setDims({ w: width, h: height })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (dims.w > 0 && dims.h > 0 && circles.length > 0) {
      setPlaced(placeCircles(circles, dims.w, dims.h))
    }
  }, [circles, dims])

  return (
    <div ref={fieldRef} className="relative flex-1 bg-white rounded-2xl shadow-inner overflow-hidden m-4">
      {placed.map(({ circle, x, y }) => (
        <CircleItem
          key={circle.id}
          circle={circle}
          x={x}
          y={y}
          size={CIRCLE_SIZE}
        />
      ))}
    </div>
  )
}
