import React from 'react'
import type { GameMode } from '../../core/types'

interface ModeSelectorProps {
  currentMode: GameMode
  onModeChange: (mode: GameMode) => void
  isGameActive: boolean
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  currentMode,
  onModeChange,
  isGameActive
}) => {
  return (
    <div className="flex bg-gray-800 rounded-lg p-1 mb-6">
      <button
        onClick={() => onModeChange('arcade')}
        disabled={isGameActive}
        className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
          currentMode === 'arcade'
            ? 'bg-blue-600 text-white'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
        } ${isGameActive ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        🎮 Arcade Mode
      </button>
      <button
        onClick={() => onModeChange('timeTrialMode')}
        disabled={isGameActive}
        className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
          currentMode === 'timeTrialMode'
            ? 'bg-blue-600 text-white'
            : 'text-gray-400 hover:text-white hover:bg-gray-700'
        } ${isGameActive ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        ⏱️ Time Trial (60s)
      </button>
    </div>
  )
}
