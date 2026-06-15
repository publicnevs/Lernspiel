import { useState } from 'react'
import type { Category, GameMode } from '../types'
import { CATEGORY_EMOJIS, CATEGORY_LABELS } from '../engine/units'
import { useGameStore } from '../store/gameStore'

const CATEGORIES: Category[] = ['laenge', 'masse', 'flaeche', 'volumen', 'fluessigkeit']

export function HomeScreen() {
  const startLevel = useGameStore(s => s.startLevel)
  const [selectedCat, setSelectedCat] = useState<Category>('laenge')
  const [selectedMode, setSelectedMode] = useState<GameMode>(1)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-lg w-full">
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🎓</div>
          <h1 className="text-4xl font-bold text-gray-900">Einheiten-Master</h1>
          <p className="text-gray-500 mt-2">Lerne Maßeinheiten spielerisch kennen</p>
        </div>

        {/* Category selection */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Kategorie wählen
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={[
                  'flex flex-col items-center p-4 rounded-2xl border-2 font-semibold transition-all duration-150',
                  selectedCat === cat
                    ? 'border-gray-900 bg-gray-900 text-white shadow-lg scale-105'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400',
                ].join(' ')}
              >
                <span className="text-3xl mb-1">{CATEGORY_EMOJIS[cat]}</span>
                <span className="text-sm">{CATEGORY_LABELS[cat]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mode selection */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Spielmodus wählen
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {([1, 2] as GameMode[]).map(m => (
              <button
                key={m}
                onClick={() => setSelectedMode(m)}
                className={[
                  'flex flex-col items-center p-4 rounded-2xl border-2 font-semibold transition-all duration-150',
                  selectedMode === m
                    ? 'border-gray-900 bg-gray-900 text-white shadow-lg scale-105'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400',
                ].join(' ')}
              >
                <span className="text-3xl mb-1">{m === 1 ? '🔢' : '🔗'}</span>
                <span className="text-sm">{m === 1 ? 'Sortieren' : 'Paare finden'}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => startLevel(selectedCat, selectedMode)}
          className="w-full bg-gray-900 text-white font-bold text-lg py-4 rounded-2xl hover:bg-gray-700 active:scale-95 transition-all shadow-lg"
        >
          Spiel starten 🚀
        </button>

        {selectedMode === 1 && (
          <p className="text-center text-xs text-gray-400 mt-4">
            Klicke die Kreise in aufsteigender Reihenfolge ihrer Größe an
          </p>
        )}
        {selectedMode === 2 && (
          <p className="text-center text-xs text-gray-400 mt-4">
            Finde die passenden Paare: Kategoriename + zugehöriger Wert
          </p>
        )}
      </div>
    </div>
  )
}
