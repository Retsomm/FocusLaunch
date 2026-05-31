import { useState } from 'react'
import { usePomodoro } from '../hooks/usePomodoro'

const PRESETS = [
  { label: '25分', minutes: 25 },
  { label: '15分', minutes: 15 },
  { label: '5分', minutes: 5 },
]

export function TimerSelector() {
  const { setDuration, totalTime } = usePomodoro()
  const [customVal, setCustomVal] = useState('')
  const [showCustom, setShowCustom] = useState(false)

  const handleCustomSubmit = () => {
    const n = parseInt(customVal, 10)
    if (!isNaN(n) && n > 0 && n <= 180) {
      setDuration(n)
      setShowCustom(false)
      setCustomVal('')
    }
  }

  return (
    <div className="flex items-center gap-2 justify-center flex-wrap">
      {PRESETS.map((p) => {
        const active = totalTime === p.minutes * 60
        return (
          <button
            key={p.minutes}
            onClick={() => { setDuration(p.minutes); setShowCustom(false) }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all
              ${active
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
          >
            {p.label}
          </button>
        )
      })}
      <button
        onClick={() => setShowCustom((v) => !v)}
        className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/10 text-white/70 hover:bg-white/20 transition-all"
      >
        自訂
      </button>
      {showCustom && (
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={180}
            value={customVal}
            onChange={(e) => setCustomVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCustomSubmit()}
            placeholder="分鐘"
            className="w-20 px-2 py-1 rounded bg-white/10 text-white text-sm border border-white/20 focus:outline-none focus:border-red-400"
          />
          <button
            onClick={handleCustomSubmit}
            className="px-3 py-1 rounded bg-red-500 text-white text-sm hover:bg-red-400 transition-all"
          >
            確定
          </button>
        </div>
      )}
    </div>
  )
}
