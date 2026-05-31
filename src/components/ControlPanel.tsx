import { usePomodoro } from '../hooks/usePomodoro'
import { useTimerStore } from '../stores/timerStore'

export function ControlPanel() {
  const { stopwatchTime, stopwatchRunning, setStopwatchRunning, formatTime } =
    usePomodoro()
  const setStopwatchTime = useTimerStore((s) => s.setStopwatchTime)

  const toggleStopwatch = () => setStopwatchRunning(!stopwatchRunning)
  const resetStopwatch = () => {
    setStopwatchRunning(false)
    setStopwatchTime(0)
  }

  return (
    <div className="flex flex-col items-center gap-3 bg-white/5 rounded-2xl px-6 py-4 border border-white/10">
      <span className="text-xs text-white/50 uppercase tracking-widest">碼表</span>
      <span className="text-2xl font-mono font-bold text-green-300 tracking-widest">
        {formatTime(stopwatchTime)}
      </span>
      <div className="flex gap-2">
        <button
          onClick={toggleStopwatch}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all
            ${stopwatchRunning
              ? 'bg-yellow-500 text-black hover:bg-yellow-400'
              : 'bg-green-600 text-white hover:bg-green-500'
            }`}
        >
          {stopwatchRunning ? '⏸' : '▶'}
        </button>
        <button
          onClick={resetStopwatch}
          className="px-4 py-1.5 rounded-full text-sm bg-white/10 text-white/70 hover:bg-white/20 transition-all"
        >
          ↺
        </button>
      </div>
    </div>
  )
}
