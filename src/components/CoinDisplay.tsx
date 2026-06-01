import { useTimerStore } from '../stores/timerStore'

export function CoinDisplay() {
  const coins = useTimerStore((s) => s.coins)
  const totalPomodoros = useTimerStore((s) => s.totalPomodoros)

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1.5 bg-yellow-500/15 border border-yellow-500/30 rounded-full px-3 py-1">
        <span className="text-base">🪙</span>
        <span className="text-sm font-bold text-yellow-300 tabular-nums">{coins}</span>
      </div>
      <div className="flex items-center gap-1.5 bg-white/8 border border-white/15 rounded-full px-3 py-1">
        <span className="text-xs">🚀</span>
        <span className="text-xs text-white/60 tabular-nums">{totalPomodoros}</span>
      </div>
    </div>
  )
}
