import { describe, it, expect } from 'vitest'
import { convert } from './converter'
import { UNITS } from './units'
import { generateSortLevel, generatePairLevel } from './levelGen'

const L = UNITS.laenge
const M = UNITS.masse
const A = UNITS.flaeche
const V = UNITS.volumen
const F = UNITS.fluessigkeit

describe('convert()', () => {
  it('1 km → mm = 1 000 000', () => {
    const km = L.find(u => u.id === 'km')!
    const mm = L.find(u => u.id === 'mm')!
    expect(convert(1, km, mm)).toBe(1_000_000)
  })

  it('1000 mm → m = 1', () => {
    const mm = L.find(u => u.id === 'mm')!
    const m  = L.find(u => u.id === 'm')!
    expect(convert(1000, mm, m)).toBe(1)
  })

  it('1 t → mg = 1 000 000 000', () => {
    const t  = M.find(u => u.id === 't')!
    const mg = M.find(u => u.id === 'mg')!
    expect(convert(1, t, mg)).toBe(1_000_000_000)
  })

  it('1000 g → kg = 1', () => {
    const g  = M.find(u => u.id === 'g')!
    const kg = M.find(u => u.id === 'kg')!
    expect(convert(1000, g, kg)).toBe(1)
  })

  it('1 ha → m² = 10 000', () => {
    const ha = A.find(u => u.id === 'ha')!
    const m2 = A.find(u => u.id === 'm2')!
    expect(convert(1, ha, m2)).toBe(10_000)
  })

  it('1 m³ → cm³ = 1 000 000', () => {
    const m3  = V.find(u => u.id === 'm3')!
    const cm3 = V.find(u => u.id === 'cm3')!
    expect(convert(1, m3, cm3)).toBe(1_000_000)
  })

  it('1 l → ml = 1000', () => {
    const l  = F.find(u => u.id === 'l')!
    const ml = F.find(u => u.id === 'ml')!
    expect(convert(1, l, ml)).toBe(1_000)
  })
})

describe('generateSortLevel()', () => {
  it('returns 10 circles', () => {
    expect(generateSortLevel('laenge')).toHaveLength(10)
  })

  it('all circles have unique trueBaseValue', () => {
    const circles = generateSortLevel('masse')
    const values = circles.map(c => c.trueBaseValue)
    expect(new Set(values).size).toBe(10)
  })

  it('all circles have kind "sort"', () => {
    generateSortLevel('flaeche').forEach(c => expect(c.kind).toBe('sort'))
  })
})

describe('generatePairLevel()', () => {
  it('returns 10 circles (5 pairs)', () => {
    const all: import('../types').Category[] = ['laenge', 'masse', 'flaeche', 'volumen', 'fluessigkeit']
    expect(generatePairLevel(all)).toHaveLength(10)
  })

  it('each pairId appears exactly twice', () => {
    const all: import('../types').Category[] = ['laenge', 'masse', 'flaeche', 'volumen', 'fluessigkeit']
    const circles = generatePairLevel(all)
    const counts: Record<string, number> = {}
    circles.forEach(c => { counts[c.pairId] = (counts[c.pairId] ?? 0) + 1 })
    Object.values(counts).forEach(count => expect(count).toBe(2))
  })
})
