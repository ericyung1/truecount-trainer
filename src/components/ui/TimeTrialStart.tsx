import React from 'react'
import { Button } from './Button'

interface TimeTrialStartProps {
  onStart30: () => void
  onStart60: () => void
  onBackToArcade: () => void
}

export const TimeTrialStart: React.FC<TimeTrialStartProps> = ({
  onStart30,
  onStart60,
  onBackToArcade,
}) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 md:p-8 max-w-md mx-auto text-center">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          ⏱️ Time Trial Challenge
        </h2>
        <div className="w-16 h-1 bg-blue-500 mx-auto rounded"></div>
      </div>

      <div className="mb-8">
        <p className="text-gray-300 text-sm md:text-base">
          Test your speed and accuracy! Get as many correct answers as possible before time runs out.
        </p>
      </div>

      <div className="space-y-4 mb-8">
        <div className="bg-gray-700 rounded-lg p-4">
          <div className="text-2xl font-bold text-blue-400 mb-2">
            Choose Your Challenge
          </div>
          <div className="text-sm text-gray-400">
            Select duration and start practicing
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-colors cursor-pointer" onClick={onStart30}>
            <div className="text-xl font-bold text-orange-400">
              30s
            </div>
            <div className="text-xs text-gray-400">
              Quick Sprint
            </div>
          </div>
          <div className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-colors cursor-pointer" onClick={onStart60}>
            <div className="text-xl font-bold text-green-400">
              60s
            </div>
            <div className="text-xs text-gray-400">
              Standard
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <Button 
          onClick={onStart60}
          className="w-full py-3 text-lg bg-blue-600 hover:bg-blue-700"
        >
          🚀 Start 60 Second Challenge
        </Button>
        <Button 
          onClick={onStart30}
          className="w-full py-3 text-lg bg-orange-600 hover:bg-orange-700"
        >
          ⚡ Start 30 Second Sprint
        </Button>
        <Button 
          onClick={onBackToArcade}
          variant="outline"
          className="w-full py-2 text-gray-300 border-gray-600 hover:bg-gray-700"
        >
          ← Back to Arcade Mode
        </Button>
      </div>
    </div>
  )
}
