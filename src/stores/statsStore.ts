import { create } from 'zustand'
import type { GameStats } from '../core/types'

interface StatsStore extends GameStats {
  recordAnswer: (isCorrect: boolean) => void
  recordTimeTrialScore: (score: number) => void
  resetStats: () => void
}

const initialStats: GameStats = {
  totalAttempts: 0,
  correctAttempts: 0,
  currentStreak: 0,
  longestStreak: 0,
  timeTrialBest: 0,
  accuracy: 0,
}

export const useStatsStore = create<StatsStore>((set) => ({
  ...initialStats,

  recordAnswer: (isCorrect) => {
    set((state) => {
      const newTotalAttempts = state.totalAttempts + 1
      const newCorrectAttempts = state.correctAttempts + (isCorrect ? 1 : 0)
      const newCurrentStreak = isCorrect ? state.currentStreak + 1 : 0
      const newLongestStreak = Math.max(state.longestStreak, newCurrentStreak)
      const newAccuracy = Math.round((newCorrectAttempts / newTotalAttempts) * 100)

      return {
        totalAttempts: newTotalAttempts,
        correctAttempts: newCorrectAttempts,
        currentStreak: newCurrentStreak,
        longestStreak: newLongestStreak,
        accuracy: newAccuracy,
      }
    })
  },

  recordTimeTrialScore: (score) => {
    set((state) => ({
      timeTrialBest: Math.max(state.timeTrialBest, score),
    }))
  },

  resetStats: () => set(initialStats),
}))