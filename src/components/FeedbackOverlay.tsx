import { useGameStore } from '../store/gameStore'
import { formatTime } from '../hooks/useTimer'

export function FeedbackOverlay() {
  const { score, timeElapsed, mode, richtige, paare, lives, startLevel, category, goHome } = useGameStore(s => ({
    score: s.score,
    timeElapsed: s.timeElapsed,
    mode: s.mode,
    richtige: s.richtige,
    paare: s.paare,
    lives: s.lives,
    startLevel: s.startLevel,
    category: s.category,
    goHome: s.goHome,
  }))

  const isGameOver = lives <= 0
  const title = isGameOver ? '💔 Game Over' : '🎉 Level geschafft!'
  const subtitle = isGameOver
    ? 'Keine Leben mehr übrig'
    : mode === 1
      ? `Du hast ${richtige} Einheiten korrekt sortiert!`
      : `Du hast ${paare} Paare gefunden!`

  return (
    <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-sm w-full mx-4 text-center">
        <div className="text-5xl mb-4">{isGameOver ? '💔' : '⭐'}</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
        <p className="text-gray-600 mb-6">{subtitle}</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-yellow-50 rounded-xl p-3">
            <div className="text-xs text-gray-500 uppercase tracking-wide">Punkte</div>
            <div className="text-2xl font-bold text-yellow-600">{score}</div>
          </div>
          <div className="bg-blue-50 rounded-xl p-3">
            <div className="text-xs text-gray-500 uppercase tracking-wide">Zeit</div>
            <div className="text-2xl font-bold text-blue-600">{formatTime(timeElapsed)}</div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => startLevel(category, mode)}
            className="flex-1 bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-gray-700 transition-colors"
          >
            Nochmal
          </button>
          <button
            onClick={goHome}
            className="flex-1 bg-gray-100 text-gray-900 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
          >
            Startseite
          </button>
        </div>
      </div>
    </div>
  )
}
