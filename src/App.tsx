import { useGameStore } from './store/gameStore'
import { HomeScreen } from './screens/HomeScreen'
import { GameScreen } from './screens/GameScreen'

function App() {
  const phase = useGameStore(s => s.phase)

  if (phase === 'home') return <HomeScreen />
  return <GameScreen />
}

export default App
