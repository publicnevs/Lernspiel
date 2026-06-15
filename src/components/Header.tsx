import { useGameStore } from '../store/gameStore'
import { formatTime } from '../hooks/useTimer'

export function Header() {
  const { lives, score, timeElapsed, mode, richtige, paare, goHome } = useGameStore(s => ({
    lives: s.lives,
    score: s.score,
    timeElapsed: s.timeElapsed,
    mode: s.mode,
    richtige: s.richtige,
    paare: s.paare,
    goHome: s.goHome,
  }))

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-gray-900 text-white shadow-lg">
      <button
        onClick={goHome}
        className="text-2xl hover:scale-110 transition-transform"
        aria-label="Zurück zur Startseite"
      >
        🏠
      </button>

      <div className="flex items-center gap-6">
        <div className="flex gap-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className={`text-xl transition-all duration-300 ${i < lives ? '' : 'opacity-20'}`}>
              ❤️
            </span>
          ))}
        </div>

        <div className="text-center">
          <div className="text-xs text-gray-400 uppercase tracking-wider">Zeit</div>
          <div className="font-mono text-lg font-bold">{formatTime(timeElapsed)}</div>
        </div>

        {mode === 1 ? (
          <div className="text-center">
            <div className="text-xs text-gray-400 uppercase tracking-wider">Richtige</div>
            <div className="text-lg font-bold text-green-400">{richtige}</div>
          </div>
        ) : (
          <div className="text-center">
            <div className="text-xs text-gray-400 uppercase tracking-wider">Paare</div>
            <div className="text-lg font-bold text-blue-400">{paare}</div>
          </div>
        )}

        <div className="text-center">
          <div className="text-xs text-gray-400 uppercase tracking-wider">Punkte</div>
          <div className="text-lg font-bold text-yellow-400">{score}</div>
        </div>
      </div>
    </header>
  )
}
