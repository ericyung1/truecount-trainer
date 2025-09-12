import React, { useState } from 'react'
import { DiscardTray } from './components/ui/DiscardTray'
import { Button } from './components/ui/Button'

function App() {
  const [decksDiscarded, setDecksDiscarded] = useState(2.5)
  const totalDecks = 6

  const handleRandomize = () => {
    // Generate random decks discarded for demo (0 to 5.75 in 0.25 increments)
    const max = totalDecks - 0.25
    const steps = Math.floor(max / 0.25)
    const randomStep = Math.floor(Math.random() * (steps + 1))
    setDecksDiscarded(randomStep * 0.25)
  }

  const handleIncrease = () => {
    setDecksDiscarded(prev => Math.min(totalDecks - 0.25, prev + 0.25))
  }

  const handleDecrease = () => {
    setDecksDiscarded(prev => Math.max(0, prev - 0.25))
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">
          Blackjack True Count Trainer
        </h1>
        
        <div className="max-w-2xl mx-auto">
          {/* Phase 3 Demo: SVG Discard Tray */}
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-center">
              SVG Discard Tray Demo
            </h2>
            
            <DiscardTray 
              totalDecks={totalDecks}
              decksDiscarded={decksDiscarded}
              className="mb-6"
            />
            
            <div className="text-center space-y-4">
              <p className="text-lg">
                <span className="text-blue-400">Decks Discarded:</span> {decksDiscarded.toFixed(2)} / {totalDecks}
              </p>
              <p className="text-lg">
                <span className="text-green-400">Decks Remaining:</span> {(totalDecks - decksDiscarded).toFixed(2)}
              </p>
              
              <div className="flex justify-center gap-3 flex-wrap">
                <Button onClick={handleDecrease} size="sm" disabled={decksDiscarded <= 0}>
                  - 0.25
                </Button>
                <Button onClick={handleIncrease} size="sm" disabled={decksDiscarded >= totalDecks - 0.25}>
                  + 0.25
                </Button>
                <Button onClick={handleRandomize} variant="secondary">
                  Randomize
                </Button>
              </div>
            </div>
          </div>

          <div className="text-center text-gray-400">
            <p className="text-sm">
              ✅ Phase 1: Architecture Complete<br/>
              ✅ Phase 2: Core Domain & Tests Complete<br/>
              🚧 Phase 3: SVG Discard Tray Component (In Progress)
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
