import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { GameStats, Difficulty } from '../core/types'

interface StatsStore extends GameStats {
  recordAnswer: (isCorrect: boolean, difficulty: Difficulty) => void
  recordTimeTrialScore: (score: number, duration: number) => void
  resetStats: () => void
  resetDifficultyStats: (difficulty: Difficulty) => void
}

const initialStats: GameStats = {
  totalAttempts: 0,
  correctAttempts: 0,
  currentStreak: 0,
  longestStreak: 0,
  timeTrialBest30s: 0,
  timeTrialBest60s: 0,
  accuracy: 0,
  difficultyStats: {
    easy: { attempts: 0, correct: 0 },
    medium: { attempts: 0, correct: 0 },
    hard: { attempts: 0, correct: 0 },
  },
}

export const useStatsStore = create<StatsStore>()(
  persist(
    (set) => ({
      ...initialStats,

      recordAnswer: (isCorrect, difficulty) => {
        set((state) => {
          const newTotalAttempts = state.totalAttempts + 1
          const newCorrectAttempts = state.correctAttempts + (isCorrect ? 1 : 0)
          const newCurrentStreak = isCorrect ? state.currentStreak + 1 : 0
          const newLongestStreak = Math.max(state.longestStreak, newCurrentStreak)
          const newAccuracy = Math.round((newCorrectAttempts / newTotalAttempts) * 100)

          // Update difficulty-specific stats
          const newDifficultyStats = { ...state.difficultyStats }
          newDifficultyStats[difficulty] = {
            attempts: newDifficultyStats[difficulty].attempts + 1,
            correct: newDifficultyStats[difficulty].correct + (isCorrect ? 1 : 0),
          }

          return {
            totalAttempts: newTotalAttempts,
            correctAttempts: newCorrectAttempts,
            currentStreak: newCurrentStreak,
            longestStreak: newLongestStreak,
            accuracy: newAccuracy,
            difficultyStats: newDifficultyStats,
          }
        })
      },

      recordTimeTrialScore: (score, duration) => {
        set((state) => {
          if (duration === 30) {
            return { timeTrialBest30s: Math.max(state.timeTrialBest30s, score) }
          } else if (duration === 60) {
            return { timeTrialBest60s: Math.max(state.timeTrialBest60s, score) }
          }
          return state
        })
      },

      resetStats: () => set(initialStats),

      resetDifficultyStats: (difficulty) => {
        set((state) => ({
          difficultyStats: {
            ...state.difficultyStats,
            [difficulty]: { attempts: 0, correct: 0 },
          },
        }))
      },
    }),
    {
      name: 'truecount-stats',
      storage: createJSONStorage(() => localStorage),
    }
  )
)