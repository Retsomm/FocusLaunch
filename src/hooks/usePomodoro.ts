import { useEffect, useRef, useCallback } from 'react'
import { useTimerStore } from '../stores/timerStore'

export function usePomodoro() {
  const {
    currentTime,
    totalTime,
    isRunning,
    setIsRunning,
    setProgress,
    reset,
    stopwatchTime,
    stopwatchRunning,
    setStopwatchRunning,
  } = useTimerStore()

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const stopwatchRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const playNotification = useCallback(() => {
    try {
      const ctx = new AudioContext()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 880
      gain.gain.setValueAtTime(0.3, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 1)
    } catch {}

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('宇宙漫遊完成！', { body: '太空探索任務結束，補充能量後繼續出發！' })
    }
  }, [])

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        const { currentTime: cur, totalTime: tot } = useTimerStore.getState()
        const next = cur - 1
        if (next <= 0) {
          playNotification()
          const { totalTime } = useTimerStore.getState()
          useTimerStore.setState({ currentTime: totalTime, isRunning: false, progress: 0 })
          useTimerStore.getState().incrementPomodoros()
        } else {
          useTimerStore.setState({ currentTime: next, progress: 1 - next / tot })
        }
      }, 1000)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning, playNotification])

  useEffect(() => {
    if (stopwatchRunning) {
      stopwatchRef.current = setInterval(() => {
        useTimerStore.setState((state) => ({
          stopwatchTime: state.stopwatchTime + 1,
        }))
      }, 1000)
    } else {
      if (stopwatchRef.current) clearInterval(stopwatchRef.current)
    }
    return () => {
      if (stopwatchRef.current) clearInterval(stopwatchRef.current)
    }
  }, [stopwatchRunning])

  const start = useCallback(() => setIsRunning(true), [setIsRunning])
  const pause = useCallback(() => setIsRunning(false), [setIsRunning])
  const toggle = useCallback(
    () => setIsRunning(!isRunning),
    [isRunning, setIsRunning]
  )

  const resetTimer = useCallback(() => {
    reset()
    setProgress(0)
  }, [reset, setProgress])

  const setDuration = useCallback(
    (minutes: number) => {
      const seconds = minutes * 60
      useTimerStore.setState({
        totalTime: seconds,
        currentTime: seconds,
        isRunning: false,
        progress: 0,
      })
    },
    []
  )

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  return {
    currentTime,
    totalTime,
    isRunning,
    start,
    pause,
    toggle,
    reset: resetTimer,
    setDuration,
    formatTime,
    stopwatchTime,
    stopwatchRunning,
    setStopwatchRunning,
  }
}
