import { useGameStore } from '../store/gameStore'
import { useTimer } from '../hooks/useTimer'
import { Header } from '../components/Header'
import { GameField } from '../components/GameField'
import { FeedbackOverlay } from '../components/FeedbackOverlay'

export function GameScreen() {
  useTimer()

  const { circles, phase, mode } = useGameStore(s => ({
    circles: s.circles,
    phase: s.phase,
    mode: s.mode,
  }))

  return (
    <div className="flex flex-col h-screen bg-gray-100 relative">
      <Header />

      {mode === 1 && (
        <div className="px-4 pt-2 pb-0">
          <p className="text-xs text-gray-500 text-center">
            Klicke die Kreise vom <strong>kleinsten</strong> zum <strong>größten</strong> Wert
          </p>
        </div>
      )}
      {mode === 2 && (
        <div className="px-4 pt-2 pb-0">
          <p className="text-xs text-gray-500 text-center">
            Klicke einen <strong>Kategorienamen</strong> und dann den passenden <strong>Wert</strong> (oder umgekehrt)
          </p>
        </div>
      )}

      <GameField circles={circles} />

      {phase === 'result' && <FeedbackOverlay />}
    </div>
  )
}
