import { create } from 'zustand'
import type { AppSettings, Precision } from '../core/types'

interface SettingsStore extends AppSettings {
  setPrecision: (precision: Precision) => void
  setSoundEnabled: (enabled: boolean) => void
  setTheme: (theme: 'dark' | 'light') => void
  showDeckInfo: boolean
  setShowDeckInfo: (show: boolean) => void
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  // Default settings
  precision: 0.5,
  soundEnabled: false,
  theme: 'dark',
  showDeckInfo: false,

  // Actions
  setPrecision: (precision) => set({ precision }),
  setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
  setTheme: (theme) => set({ theme }),
  setShowDeckInfo: (showDeckInfo) => set({ showDeckInfo }),
}))