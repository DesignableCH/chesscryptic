import { useState } from 'react'
import HubScreen from './components/HubScreen'
import PuzzleScreen from './components/PuzzleScreen'
import GuideScreen from './components/GuideScreen'

function App() {
  const [screen, setScreen] = useState({ view: 'hub' })

  if (screen.view === 'puzzle') {
    return (
      <PuzzleScreen
        dateKey={screen.dateKey}
        onBack={() => setScreen({ view: 'hub' })}
        onNavigate={(dateKey) => setScreen({ view: 'puzzle', dateKey })}
      />
    )
  }

  if (screen.view === 'guide') {
    return (
      <GuideScreen
        onBack={() => setScreen({ view: 'hub' })}
      />
    )
  }

  return (
    <HubScreen
      onPlay={() => setScreen({ view: 'puzzle' })}
      onPlayPuzzle={(dateKey) => setScreen({ view: 'puzzle', dateKey })}
      onGuide={() => setScreen({ view: 'guide' })}
    />
  )
}

export default App
