import React, { useState, useEffect } from 'react'
import { DiscardTray } from './components/ui/DiscardTray'
import { Button } from './components/ui/Button'
import { generateGameRound } from './core/domain/roundGenerator'
import { validateAnswer } from './core/domain/gameLogic'
import type { GameRound, Precision } from './core/types'

// Settings icon component
const SettingsIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

function App() {
  const [currentRound, setCurrentRound] = useState<GameRound | null>(null)
  const [userAnswer, setUserAnswer] = useState('')
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  
  // Settings
  const [precision, setPrecision] = useState<Precision>(0.5)
  const [showDeckInfo, setShowDeckInfo] = useState(false)

  // Generate initial round
  useEffect(() => {
    generateNewRound()
  }, [precision])

  const generateNewRound = () => {
    const newRound = generateGameRound(precision)
    setCurrentRound(newRound)
    setUserAnswer('')
    setFeedback(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentRound || !userAnswer.trim()) return

    const isCorrect = validateAnswer(userAnswer, currentRound.expectedTrueCount)
    
    setFeedback({
      isCorrect,
      message: isCorrect 
        ? 'Correct!' 
        : `Incorrect. The true count is ${currentRound.expectedTrueCount}`
    })

    // Auto-advance after 2 seconds
    setTimeout(() => {
      generateNewRound()
    }, 2000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && userAnswer.trim() && !feedback) {
      handleSubmit(e as any)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Settings Button */}
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
        >
          <SettingsIcon />
        </button>
        
        {/* Settings Menu */}
        {showSettings && (
          <div className="absolute right-0 top-12 bg-gray-800 rounded-lg p-4 shadow-lg min-w-[200px]">
            <h3 className="font-semibold mb-3">Settings</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">Precision</label>
                <select 
                  value={precision} 
                  onChange={(e) => setPrecision(parseFloat(e.target.value) as Precision)}
                  className="w-full bg-gray-700 rounded px-2 py-1 text-sm"
                >
                  <option value={0.5}>0.5 decks (3.5, 4.0, 4.5)</option>
                  <option value={0.25}>0.25 decks (3.25, 3.5, 3.75)</option>
                </select>
              </div>
              
              <div>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={showDeckInfo}
                    onChange={(e) => setShowDeckInfo(e.target.checked)}
                    className="rounded"
                  />
                  <span className="text-sm">Show deck information</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-4xl font-bold text-center mb-8">
          Blackjack True Count Trainer
        </h1>
        
        <div className="max-w-md md:max-w-2xl mx-auto">
          {currentRound && (
            <div className="bg-gray-800 rounded-lg p-4 md:p-6 mb-8">
              {/* Discard Tray */}
              <DiscardTray 
                totalDecks={6}
                decksDiscarded={currentRound.decksDiscarded}
                className="mb-6"
              />
              
              {/* Running Count Display */}
              <div className="text-center mb-6">
                <p className="text-lg md:text-xl mb-2">
                  <span className="text-blue-400">Running Count:</span> 
                  <span className="text-3xl md:text-4xl font-bold ml-2">{currentRound.runningCount}</span>
                </p>
                
                {showDeckInfo && (
                  <div className="text-sm text-gray-400">
                    <p>Decks Discarded: {currentRound.decksDiscarded.toFixed(2)}</p>
                    <p>Decks Remaining: {currentRound.decksRemaining.toFixed(2)}</p>
                  </div>
                )}
              </div>
              
              {/* Answer Input */}
              <form onSubmit={handleSubmit} className="text-center">
                <div className="mb-4">
                  <label className="block text-lg mb-2">What's the True Count?</label>
                  <input
                    type="number"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={!!feedback}
                    className="w-24 md:w-32 text-center text-xl md:text-2xl p-2 rounded bg-gray-700 border border-gray-600 focus:border-blue-500 focus:outline-none"
                    placeholder="?"
                    inputMode="numeric"
                  />
                </div>
                
                {!feedback && (
                  <Button 
                    type="submit" 
                    disabled={!userAnswer.trim()}
                    className="px-6 py-2"
                  >
                    Submit
                  </Button>
                )}
              </form>
              
              {/* Feedback */}
              {feedback && (
                <div className={`text-center mt-4 p-3 rounded ${
                  feedback.isCorrect 
                    ? 'bg-green-900 text-green-200' 
                    : 'bg-red-900 text-red-200'
                }`}>
                  <p className="text-lg font-semibold">{feedback.message}</p>
                  <p className="text-sm mt-1">Next round in a moment...</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
