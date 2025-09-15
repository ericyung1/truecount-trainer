import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { AppSettings, Precision, Difficulty } from '../core/types'

interface SettingsStore extends AppSettings {
  setPrecision: (precision: Precision) => void
  setDifficulty: (difficulty: Difficulty) => void
  setSoundEnabled: (enabled: boolean) => void
  setTheme: (theme: 'dark' | 'light') => void
  setShowDeckInfo: (show: boolean) => void
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      // Default settings
      precision: 0.5,
      difficulty: 'medium',
      soundEnabled: false,
      theme: 'dark',
      showDeckInfo: false,

      // Actions
      setPrecision: (precision) => set({ precision }),
      setDifficulty: (difficulty) => set({ difficulty }),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setTheme: (theme) => set({ theme }),
      setShowDeckInfo: (showDeckInfo) => set({ showDeckInfo }),
    }),
    {
      name: 'truecount-settings',
      storage: createJSONStorage(() => localStorage),
    }
  )
)