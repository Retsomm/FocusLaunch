import { usePomodoro } from '../hooks/usePomodoro'
import { useTimerStore } from '../stores/timerStore'

export function PomodoroTimer() {
  const { currentTime, isRunning, toggle, reset, formatTime } = usePomodoro()
  const progress = useTimerStore((s) => s.progress)

  const radius = 68
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - progress)

  const statusLabel = isRunning ? '🚀 探索中' : progress > 0 ? '⏸ 待機中' : '準備起航'

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Circular progress ring */}
      <div className="relative flex items-center justify-center">
        <svg width="164" height="164" className="-rotate-90">
          <circle
            cx="82"
            cy="82"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="7"
          />
          <circle
            cx="82"
            cy="82"
            r={radius}
            fill="none"
            stroke="#6366f1"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute flex flex-col items-center gap-0.5">
          <span className="text-2xl font-mono font-bold text-white tracking-widest">
            {formatTime(currentTime)}
          </span>
          <span className="text-xs text-white/50">
            {statusLabel}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <button
          onClick={toggle}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all shadow-lg
            ${isRunning
              ? 'bg-yellow-500 hover:bg-yellow-400 text-black shadow-yellow-500/30'
              : 'bg-indigo-500 hover:bg-indigo-400 text-white shadow-indigo-500/30'
            }`}
        >
          {isRunning ? '⏸ 暫停' : '🚀 出發'}
        </button>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm bg-white/10 hover:bg-white/20 text-white/80 transition-all"
        >
          ↺ 重設
        </button>
      </div>
    </div>
  )
}
