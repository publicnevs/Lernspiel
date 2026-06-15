import type { Category, Unit } from '../types'

export const CATEGORY_LABELS: Record<Category, string> = {
  laenge: 'Länge',
  masse: 'Masse',
  flaeche: 'Fläche',
  volumen: 'Volumen',
  fluessigkeit: 'Flüssigkeit',
}

export const CATEGORY_EMOJIS: Record<Category, string> = {
  laenge: '📏',
  masse: '⚖️',
  flaeche: '🟦',
  volumen: '📦',
  fluessigkeit: '💧',
}

// All baseValues are expressed in the smallest unit of the category
export const UNITS: Record<Category, Unit[]> = {
  laenge: [
    { id: 'mm', label: 'mm', baseValue: 1 },
    { id: 'cm', label: 'cm', baseValue: 10 },
    { id: 'dm', label: 'dm', baseValue: 100 },
    { id: 'm',  label: 'm',  baseValue: 1_000 },
    { id: 'km', label: 'km', baseValue: 1_000_000 },
  ],
  masse: [
    { id: 'mg', label: 'mg', baseValue: 1 },
    { id: 'g',  label: 'g',  baseValue: 1_000 },
    { id: 'kg', label: 'kg', baseValue: 1_000_000 },
    { id: 't',  label: 't',  baseValue: 1_000_000_000 },
  ],
  flaeche: [
    { id: 'mm2', label: 'mm²', baseValue: 1 },
    { id: 'cm2', label: 'cm²', baseValue: 100 },
    { id: 'dm2', label: 'dm²', baseValue: 10_000 },
    { id: 'm2',  label: 'm²',  baseValue: 1_000_000 },
    { id: 'a',   label: 'a',   baseValue: 100_000_000 },
    { id: 'ha',  label: 'ha',  baseValue: 10_000_000_000 },
    { id: 'km2', label: 'km²', baseValue: 1_000_000_000_000 },
  ],
  volumen: [
    { id: 'cm3', label: 'cm³', baseValue: 1 },
    { id: 'dm3', label: 'dm³', baseValue: 1_000 },
    { id: 'm3',  label: 'm³',  baseValue: 1_000_000 },
  ],
  fluessigkeit: [
    { id: 'ml', label: 'ml', baseValue: 1 },
    { id: 'cl', label: 'cl', baseValue: 10 },
    { id: 'dl', label: 'dl', baseValue: 100 },
    { id: 'l',  label: 'l',  baseValue: 1_000 },
  ],
}
