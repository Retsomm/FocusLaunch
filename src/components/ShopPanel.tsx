import { useTimerStore } from '../stores/timerStore'
import { ROCKET_SKINS } from '../game/objects/Rocket'

interface ShopPanelProps {
  onClose: () => void
}

export function ShopPanel({ onClose }: ShopPanelProps) {
  const coins = useTimerStore((s) => s.coins)
  const appearanceLevel = useTimerStore((s) => s.appearanceLevel)
  const spendCoins = useTimerStore((s) => s.spendCoins)
  const setAppearanceLevel = useTimerStore((s) => s.setAppearanceLevel)

  const handleUnlock = (level: number, cost: number) => {
    if (spendCoins(cost)) {
      setAppearanceLevel(level)
    }
  }

  // Find the max unlocked level we can track
  // We track purchased levels via appearanceLevel (highest unlocked = current skin)
  // Simple model: if you bought level N, you can switch to any level <= N
  const maxUnlocked = appearanceLevel

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={onClose}>
      <div
        className="w-full max-w-lg bg-slate-900 border border-white/15 rounded-t-2xl p-5 pb-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-white">🚀 火箭升級商店</h2>
            <p className="text-xs text-white/50 mt-0.5">用宇宙幣升級你的火箭外觀</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-yellow-300">🪙 {coins}</span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/60 transition-all"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Skin list */}
        <div className="flex flex-col gap-2">
          {ROCKET_SKINS.map((skin, idx) => {
            const isActive = appearanceLevel === idx
            const isUnlocked = idx <= maxUnlocked
            const canAfford = coins >= skin.cost
            const canUnlock = !isUnlocked && idx === maxUnlocked + 1

            return (
              <div
                key={idx}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 border transition-all
                  ${isActive
                    ? 'bg-indigo-600/25 border-indigo-400/50'
                    : isUnlocked
                    ? 'bg-white/6 border-white/15 hover:bg-white/10'
                    : 'bg-white/3 border-white/8 opacity-70'
                  }`}
              >
                {/* Color preview */}
                <div
                  className="w-8 h-8 rounded-full flex-shrink-0 ring-2"
                  style={{
                    background: `#${skin.body.toString(16).padStart(6, '0')}`,
                    outline: `2px solid #${skin.accent.toString(16).padStart(6, '0')}`,
                    boxShadow: `0 0 8px #${skin.glow.toString(16).padStart(6, '0')}88`,
                  }}
                />

                {/* Name and desc */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{skin.name}</span>
                    {isActive && (
                      <span className="text-xs bg-indigo-500 text-white rounded-full px-2 py-0.5">
                        使用中
                      </span>
                    )}
                    {isUnlocked && !isActive && (
                      <span className="text-xs bg-white/15 text-white/60 rounded-full px-2 py-0.5">
                        已解鎖
                      </span>
                    )}
                  </div>
                  {skin.cost > 0 && (
                    <div className="text-xs text-yellow-400/80 mt-0.5">
                      🪙 {skin.cost} 宇宙幣
                    </div>
                  )}
                  {skin.cost === 0 && (
                    <div className="text-xs text-white/40 mt-0.5">預設外觀</div>
                  )}
                </div>

                {/* Action button */}
                {isUnlocked && !isActive && (
                  <button
                    onClick={() => setAppearanceLevel(idx)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-500 hover:bg-indigo-400 text-white transition-all"
                  >
                    切換
                  </button>
                )}
                {canUnlock && (
                  <button
                    onClick={() => handleUnlock(idx, skin.cost)}
                    disabled={!canAfford}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all
                      ${canAfford
                        ? 'bg-yellow-500 hover:bg-yellow-400 text-black'
                        : 'bg-white/10 text-white/30 cursor-not-allowed'
                      }`}
                  >
                    {canAfford ? '解鎖' : '幣不足'}
                  </button>
                )}
                {!isUnlocked && !canUnlock && (
                  <span className="text-xs text-white/25">🔒</span>
                )}
              </div>
            )
          })}
        </div>

        <p className="text-xs text-white/30 text-center mt-4">
          探索宇宙收集隨機事件來獲得宇宙幣
        </p>
      </div>
    </div>
  )
}
