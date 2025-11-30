// Global state management using Zustand
// Example stores: timerStore, userStore, analyticsStore, etc.

import { create } from 'zustand'

interface TimerState {
  isRunning: boolean
  timeLeft: number
  sessionType: 'work' | 'shortBreak' | 'longBreak'
  startTimer: () => void
  pauseTimer: () => void
  resetTimer: () => void
  setSessionType: (type: 'work' | 'shortBreak' | 'longBreak') => void
}

export const useTimerStore = create<TimerState>((set) => ({
  isRunning: false,
  timeLeft: 25 * 60, // 25 minutes in seconds
  sessionType: 'work',
  startTimer: () => set({ isRunning: true }),
  pauseTimer: () => set({ isRunning: false }),
  resetTimer: () => set({ timeLeft: 25 * 60, isRunning: false }),
  setSessionType: (type) => set({ sessionType: type }),
}))

interface UserState {
  preferences: {
    workDuration: number
    shortBreakDuration: number
    longBreakDuration: number
  }
  updatePreferences: (preferences: Partial<UserState['preferences']>) => void
}

export const useUserStore = create<UserState>((set) => ({
  preferences: {
    workDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
  },
  updatePreferences: (newPreferences) =>
    set((state) => ({
      preferences: { ...state.preferences, ...newPreferences },
    })),
}))
