import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type TimerMode = 'pomodoro' | 'stopwatch'

export interface Todo {
  id: string
  title: string
  completed: boolean
  createdAt: number
}

export interface CompletedPomodoro {
  id: string
  timestamp: number
  label: string
  todoId?: string
}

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
  // Completion modal
  showCompletionModal: boolean
  completedPomodoros: CompletedPomodoro[]
  // Todo list
  todos: Todo[]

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
  setShowCompletionModal: (show: boolean) => void
  addCompletedPomodoro: (data: Omit<CompletedPomodoro, 'id'>) => void
  addTodo: (title: string) => string
  toggleTodo: (id: string) => void
  deleteTodo: (id: string) => void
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
      showCompletionModal: false,
      completedPomodoros: [],
      todos: [],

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
        set((state) => ({
          totalPomodoros: state.totalPomodoros + 1,
          showCompletionModal: true,
        })),
      setShowCompletionModal: (show) => set({ showCompletionModal: show }),
      addCompletedPomodoro: (data) =>
        set((state) => ({
          completedPomodoros: [
            ...state.completedPomodoros,
            { ...data, id: `${Date.now()}-${Math.random()}` },
          ],
        })),
      addTodo: (title) => {
        const id = `todo-${Date.now()}-${Math.random()}`
        set((state) => ({
          todos: [
            { id, title, completed: false, createdAt: Date.now() },
            ...state.todos,
          ],
        }))
        return id
      },
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),
      deleteTodo: (id) =>
        set((state) => ({ todos: state.todos.filter((t) => t.id !== id) })),
    }),
    {
      name: 'space-pomodoro',
      partialize: (state) => ({
        coins: state.coins,
        totalPomodoros: state.totalPomodoros,
        appearanceLevel: state.appearanceLevel,
        completedPomodoros: state.completedPomodoros,
        todos: state.todos,
      }),
    }
  )
)
