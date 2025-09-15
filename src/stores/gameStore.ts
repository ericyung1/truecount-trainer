import { create } from 'zustand'
import type { GameState, GameMode, GameRound } from '../core/types'

interface GameStore extends GameState {
  setMode: (mode: GameMode) => void
  setCurrentRound: (round: GameRound | null) => void
  setUserAnswer: (answer: string) => void
  submitAnswer: () => void
  setCorrectness: (isCorrect: boolean) => void
  startTimeTrialTimer: () => void
  stopTimer: () => void
  resetGame: () => void
  incrementRoundsCompleted: () => void
}

const initialState: GameState = {
  mode: 'arcade',
  currentRound: null,
  userAnswer: '',
  isAnswerSubmitted: false,
  isCorrect: null,
  timeRemaining: 60,
  roundsCompleted: 0,
  isGameActive: false,
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialState,

  setMode: (mode) => set({ mode }),
  
  setCurrentRound: (currentRound) => set({ currentRound }),
  
  setUserAnswer: (userAnswer) => set({ userAnswer }),
  
  submitAnswer: () => set({ isAnswerSubmitted: true }),
  
  setCorrectness: (isCorrect) => set({ isCorrect }),
  
  incrementRoundsCompleted: () => set((state) => ({ 
    roundsCompleted: state.roundsCompleted + 1 
  })),
  
  startTimeTrialTimer: () => {
    set({ isGameActive: true, timeRemaining: 60, roundsCompleted: 0 })
    
    const timer = setInterval(() => {
      const { timeRemaining, isGameActive } = get()
      
      if (!isGameActive || timeRemaining <= 0) {
        clearInterval(timer)
        set({ isGameActive: false })
        return
      }
      
      set({ timeRemaining: timeRemaining - 1 })
    }, 1000)
  },
  
  stopTimer: () => set({ isGameActive: false }),
  
  resetGame: () => set({
    ...initialState,
    mode: get().mode, // Keep current mode
  }),
}))
