import React from 'react'
import { Button } from './Button'

interface EndGameModalProps {
  isOpen: boolean
  score: number
  totalRounds: number
  accuracy: number
  onPlayAgain: () => void
  onBackToMenu: () => void
}

export const EndGameModal: React.FC<EndGameModalProps> = ({
  isOpen,
  score,
  totalRounds,
  accuracy,
  onPlayAgain,
  onBackToMenu,
}) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg p-6 md:p-8 max-w-md w-full mx-4 text-center max-h-[90vh] overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Time's Up!
          </h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded"></div>
        </div>

        <div className="space-y-4 mb-8">
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="text-3xl md:text-4xl font-bold text-green-400 mb-1">
              {score}
            </div>
            <div className="text-sm text-gray-400">
              Final Score
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-700 rounded-lg p-3">
              <div className="text-xl font-bold text-blue-400">
                {accuracy}%
              </div>
              <div className="text-xs text-gray-400">
                Accuracy
              </div>
            </div>
            <div className="bg-gray-700 rounded-lg p-3">
              <div className="text-xl font-bold text-purple-400">
                {totalRounds}
              </div>
              <div className="text-xs text-gray-400">
                Total Rounds
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Button 
            onClick={onPlayAgain}
            className="w-full py-3 text-lg bg-blue-600 hover:bg-blue-700"
          >
            🎮 Play Again
          </Button>
          <Button 
            onClick={onBackToMenu}
            variant="outline"
            className="w-full py-2 text-gray-300 border-gray-600 hover:bg-gray-700"
          >
            Back to Menu
          </Button>
        </div>
      </div>
    </div>
  )
}
