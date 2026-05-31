import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type TimerMode = 'pomodoro' | 'stopwatch'

interface TimerState {
  mode: TimerMode
  totalTime: number
  currentTime: number
  isRunning: boolean
  progress: number
  stopwatchTime: number
  stopwatchRunning: boolean
  // Space game
  coins: number
  totalPomodoros: number
  appearanceLevel: number

  setMode: (mode: TimerMode) => void
  setTotalTime: (seconds: number) => void
  setCurrentTime: (seconds: number) => void
  setIsRunning: (running: boolean) => void
  setProgress: (progress: number) => void
  setStopwatchTime: (time: number) => void
  setStopwatchRunning: (running: boolean) => void
  reset: () => void
  addCoins: (n: number) => void
  spendCoins: (n: number) => boolean
  setAppearanceLevel: (level: number) => void
  incrementPomodoros: () => void
}

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      mode: 'pomodoro',
      totalTime: 25 * 60,
      currentTime: 25 * 60,
      isRunning: false,
      progress: 0,
      stopwatchTime: 0,
      stopwatchRunning: false,
      coins: 0,
      totalPomodoros: 0,
      appearanceLevel: 0,

      setMode: (mode) => set({ mode }),
      setTotalTime: (totalTime) => set({ totalTime }),
      setCurrentTime: (currentTime) => set({ currentTime }),
      setIsRunning: (isRunning) => set({ isRunning }),
      setProgress: (progress) => set({ progress }),
      setStopwatchTime: (stopwatchTime) => set({ stopwatchTime }),
      setStopwatchRunning: (stopwatchRunning) => set({ stopwatchRunning }),
      reset: () =>
        set((state) => ({
          currentTime: state.totalTime,
          isRunning: false,
          progress: 0,
        })),
      addCoins: (n) => set((state) => ({ coins: state.coins + n })),
      spendCoins: (n) => {
        if (get().coins < n) return false
        set((state) => ({ coins: state.coins - n }))
        return true
      },
      setAppearanceLevel: (level) => set({ appearanceLevel: level }),
      incrementPomodoros: () =>
        set((state) => ({ totalPomodoros: state.totalPomodoros + 1 })),
    }),
    {
      name: 'space-pomodoro',
      partialize: (state) => ({
        coins: state.coins,
        totalPomodoros: state.totalPomodoros,
        appearanceLevel: state.appearanceLevel,
      }),
    }
  )
)
