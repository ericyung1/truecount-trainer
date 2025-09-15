import React from 'react'
import { Button } from '../ui/Button'
import { useStatsStore } from '../../stores'

interface StatisticsPageProps {
  onBack: () => void
}

export const StatisticsPage: React.FC<StatisticsPageProps> = ({ onBack }) => {
  const stats = useStatsStore()

  // Calculate difficulty-specific accuracies
  const getDifficultyAccuracy = (difficulty: 'easy' | 'medium' | 'hard') => {
    const diffStats = stats.difficultyStats[difficulty]
    if (diffStats.attempts === 0) return 0
    return Math.round((diffStats.correct / diffStats.attempts) * 100)
  }

  const resetAllStats = () => {
    if (window.confirm('Are you sure you want to reset all statistics? This cannot be undone.')) {
      stats.resetStats()
    }
  }

  const resetDifficultyStats = (difficulty: 'easy' | 'medium' | 'hard') => {
    if (window.confirm(`Are you sure you want to reset ${difficulty} difficulty statistics?`)) {
      stats.resetDifficultyStats(difficulty)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 pb-safe">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 md:mb-8 gap-4">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold">📊 Statistics</h1>
            <p className="text-gray-400 mt-1 md:mt-2 text-sm md:text-base">Track your True Count training progress</p>
          </div>
          <Button 
            onClick={onBack} 
            variant="outline" 
            className="px-4 py-2 text-white border-gray-500 hover:bg-gray-700 self-start sm:self-auto"
            aria-label="Back to Game"
          >
            ← Back to Game
          </Button>
        </div>

        {/* Overall Stats */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Overall Performance</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-400">{stats.accuracy}%</div>
              <div className="text-sm text-gray-400">Overall Accuracy</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-400">{stats.currentStreak}</div>
              <div className="text-sm text-gray-400">Current Streak</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-purple-400">{stats.longestStreak}</div>
              <div className="text-sm text-gray-400">Longest Streak</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400">{stats.totalAttempts}</div>
              <div className="text-sm text-gray-400">Total Attempts</div>
            </div>
          </div>
        </div>

        {/* Time Trial Stats */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-center">⏱️ Time Trial Records</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-700 rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-orange-400 mb-2">{stats.timeTrialBest30s}</div>
              <div className="text-lg text-gray-300">30-Second Sprint</div>
              <div className="text-sm text-gray-400 mt-1">Best Score</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">{stats.timeTrialBest60s}</div>
              <div className="text-lg text-gray-300">60-Second Standard</div>
              <div className="text-sm text-gray-400 mt-1">Best Score</div>
            </div>
          </div>
        </div>

        {/* Difficulty Breakdown */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-center">🎯 Difficulty Breakdown</h2>
          <div className="space-y-4">
            {/* Easy */}
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <h3 className="text-lg font-semibold">Easy (±10)</h3>
                </div>
                <Button 
                  onClick={() => resetDifficultyStats('easy')} 
                  variant="outline" 
                  size="sm"
                  className="text-xs px-2 py-1 text-white border-gray-500 hover:bg-gray-600"
                >
                  Reset
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-green-400">{getDifficultyAccuracy('easy')}%</div>
                  <div className="text-xs text-gray-400">Accuracy</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-blue-400">{stats.difficultyStats.easy.correct}</div>
                  <div className="text-xs text-gray-400">Correct</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-400">{stats.difficultyStats.easy.attempts}</div>
                  <div className="text-xs text-gray-400">Total</div>
                </div>
              </div>
            </div>

            {/* Medium */}
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <h3 className="text-lg font-semibold">Medium (±20)</h3>
                </div>
                <Button 
                  onClick={() => resetDifficultyStats('medium')} 
                  variant="outline" 
                  size="sm"
                  className="text-xs px-2 py-1 text-white border-gray-500 hover:bg-gray-600"
                >
                  Reset
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-green-400">{getDifficultyAccuracy('medium')}%</div>
                  <div className="text-xs text-gray-400">Accuracy</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-blue-400">{stats.difficultyStats.medium.correct}</div>
                  <div className="text-xs text-gray-400">Correct</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-400">{stats.difficultyStats.medium.attempts}</div>
                  <div className="text-xs text-gray-400">Total</div>
                </div>
              </div>
            </div>

            {/* Hard */}
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <h3 className="text-lg font-semibold">Hard (±30)</h3>
                </div>
                <Button 
                  onClick={() => resetDifficultyStats('hard')} 
                  variant="outline" 
                  size="sm"
                  className="text-xs px-2 py-1 text-white border-gray-500 hover:bg-gray-600"
                >
                  Reset
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-green-400">{getDifficultyAccuracy('hard')}%</div>
                  <div className="text-xs text-gray-400">Accuracy</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-blue-400">{stats.difficultyStats.hard.correct}</div>
                  <div className="text-xs text-gray-400">Correct</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-400">{stats.difficultyStats.hard.attempts}</div>
                  <div className="text-xs text-gray-400">Total</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reset All Stats */}
        <div className="text-center">
          <Button 
            onClick={resetAllStats}
            variant="outline"
            className="px-6 py-3 text-red-400 border-red-400 hover:bg-red-900"
          >
            🗑️ Reset All Statistics
          </Button>
        </div>
      </div>
    </div>
  )
}
