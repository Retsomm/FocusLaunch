import { TC, hexA } from '../design'
import { Ico } from './Ico'
import { useTimerStore } from '../stores/timerStore'
import { ROCKET_SKINS } from '../game/objects/Rocket'

interface ShopPanelProps {
  onClose: () => void
}

function numToHex(n: number) {
  return `#${n.toString(16).padStart(6, '0')}`
}

export function ShopPanel({ onClose }: ShopPanelProps) {
  const coins = useTimerStore((s) => s.coins)
  const appearanceLevel = useTimerStore((s) => s.appearanceLevel)
  const spendCoins = useTimerStore((s) => s.spendCoins)
  const setAppearanceLevel = useTimerStore((s) => s.setAppearanceLevel)

  const maxUnlocked = appearanceLevel

  const handleUnlock = (level: number, cost: number) => {
    if (spendCoins(cost)) setAppearanceLevel(level)
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 50,
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        background: hexA('#000000', 0.68),
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
      onClick={onClose}
    >
      <div
        style={{
          position: 'relative',
          width: '100%', maxWidth: 480,
          borderRadius: '18px 18px 0 0',
          background: `linear-gradient(175deg, ${hexA('#16294d', 0.8)}, ${hexA('#060c1c', 0.9)})`,
          border: `1px solid ${TC.glassBorderHi}`,
          borderBottom: 'none',
          boxShadow: `0 -20px 60px ${hexA('#000000', 0.6)}, inset 0 1px 0 ${hexA('#ffffff', 0.08)}, 0 0 40px ${hexA(TC.cyan, 0.06)}`,
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          padding: '20px 20px 32px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* top sheen */}
        <div style={{
          position: 'absolute', top: 0, left: 16, right: 16, height: 1,
          background: `linear-gradient(90deg, transparent, ${hexA(TC.cyan, 0.45)}, transparent)`,
        }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Ico name="cart" size={17} color={TC.cyan} />
              <span style={{ fontFamily: TC.font, fontWeight: 700, fontSize: 15, color: TC.textHi, letterSpacing: '0.06em' }}>
                火箭升級商店
              </span>
            </div>
            <p style={{ fontSize: 11.5, color: TC.textDim, marginTop: 4, fontFamily: TC.font, letterSpacing: '0.04em' }}>
              用宇宙幣升級你的火箭外觀
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* coin balance */}
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '5px 11px', borderRadius: 999,
              background: hexA(TC.gold, 0.14), border: `1px solid ${hexA(TC.gold, 0.32)}`,
              color: TC.gold, fontSize: 13, fontWeight: 700, fontFamily: TC.mono,
            }}>
              <Ico name="coin" size={13} color={TC.gold} />
              {coins}
            </span>
            <button
              onClick={onClose}
              style={{
                width: 28, height: 28, borderRadius: '50%', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: hexA('#ffffff', 0.07), border: `1px solid ${TC.glassBorder}`,
                color: TC.textDim, fontSize: 13,
              }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Skin list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {ROCKET_SKINS.map((skin, idx) => {
            const isActive = appearanceLevel === idx
            const isUnlocked = idx <= maxUnlocked
            const canAfford = coins >= skin.cost
            const canUnlock = !isUnlocked && idx === maxUnlocked + 1

            return (
              <div
                key={idx}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 14px', borderRadius: 13,
                  background: isActive
                    ? hexA(TC.cyan, 0.1)
                    : isUnlocked
                    ? hexA('#0a1830', 0.6)
                    : hexA('#06101f', 0.4),
                  border: `1px solid ${isActive ? hexA(TC.cyan, 0.4) : isUnlocked ? TC.glassBorder : hexA('#ffffff', 0.06)}`,
                  boxShadow: isActive ? `0 0 20px ${hexA(TC.cyan, 0.08)}` : 'none',
                  opacity: !isUnlocked && !canUnlock ? 0.55 : 1,
                  transition: 'background 0.15s, border-color 0.15s',
                }}
              >
                {/* color swatch */}
                <div style={{
                  width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                  background: numToHex(skin.body),
                  boxShadow: `0 0 0 2px ${numToHex(skin.accent)}, 0 0 12px ${numToHex(skin.glow)}88`,
                }} />

                {/* name + cost */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 700, color: TC.textHi, fontFamily: TC.font }}>
                      {skin.name}
                    </span>
                    {isActive && (
                      <span style={{
                        padding: '2px 8px', borderRadius: 999, fontSize: 11,
                        background: hexA(TC.cyan, 0.2), border: `1px solid ${hexA(TC.cyan, 0.4)}`,
                        color: TC.cyan, fontWeight: 700, fontFamily: TC.font,
                      }}>
                        使用中
                      </span>
                    )}
                    {isUnlocked && !isActive && (
                      <span style={{
                        padding: '2px 8px', borderRadius: 999, fontSize: 11,
                        background: hexA(TC.teal, 0.12), border: `1px solid ${hexA(TC.teal, 0.25)}`,
                        color: TC.teal, fontWeight: 700, fontFamily: TC.font,
                      }}>
                        已解鎖
                      </span>
                    )}
                  </div>
                  <div style={{ marginTop: 3, fontSize: 11.5, fontFamily: TC.font }}>
                    {skin.cost === 0 ? (
                      <span style={{ color: TC.textDim }}>預設外觀</span>
                    ) : (
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 4,
                        color: canAfford ? TC.gold : TC.textDim,
                      }}>
                        <Ico name="coin" size={11} color={canAfford ? TC.gold : TC.textDim} />
                        {skin.cost} 宇宙幣
                      </span>
                    )}
                  </div>
                </div>

                {/* action */}
                {isUnlocked && !isActive && (
                  <button
                    onClick={() => setAppearanceLevel(idx)}
                    style={{
                      padding: '7px 14px', borderRadius: 9, cursor: 'pointer',
                      fontFamily: TC.font, fontWeight: 700, fontSize: 12,
                      border: `1px solid ${hexA(TC.cyan, 0.4)}`,
                      background: hexA(TC.cyan, 0.16),
                      color: TC.ice,
                      flexShrink: 0,
                    }}
                  >
                    切換
                  </button>
                )}
                {canUnlock && (
                  <button
                    onClick={() => handleUnlock(idx, skin.cost)}
                    disabled={!canAfford}
                    style={{
                      padding: '7px 14px', borderRadius: 9, cursor: canAfford ? 'pointer' : 'not-allowed',
                      fontFamily: TC.font, fontWeight: 700, fontSize: 12,
                      border: `1px solid ${canAfford ? hexA(TC.gold, 0.55) : TC.glassBorder}`,
                      background: canAfford
                        ? `linear-gradient(180deg, ${hexA(TC.gold, 0.9)}, ${hexA('#c49a00', 0.9)})`
                        : hexA('#0d1d38', 0.5),
                      color: canAfford ? '#1a0e00' : TC.textDim,
                      boxShadow: canAfford ? `0 4px 16px ${hexA(TC.gold, 0.3)}` : 'none',
                      flexShrink: 0,
                    }}
                  >
                    {canAfford ? '解鎖' : '幣不足'}
                  </button>
                )}
                {!isUnlocked && !canUnlock && (
                  <Ico name="target" size={16} color={hexA(TC.textDim, 0.4)} />
                )}
              </div>
            )
          })}
        </div>

        <p style={{
          textAlign: 'center', marginTop: 18,
          fontSize: 11.5, color: TC.textDim, fontFamily: TC.font, letterSpacing: '0.06em',
        }}>
          探索宇宙收集隨機事件來獲得宇宙幣
        </p>
      </div>
    </div>
  )
}
