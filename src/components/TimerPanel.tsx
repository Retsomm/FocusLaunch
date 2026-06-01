import { useState } from 'react'
import { TC, hexA } from '../design'
import { Ico } from './Ico'
import { usePomodoro } from '../hooks/usePomodoro'
import { useTimerStore } from '../stores/timerStore'

const PRESETS = [
  { label: '25 分', minutes: 25 },
  { label: '15 分', minutes: 15 },
  { label: '5 分', minutes: 5 },
]

export function TimerPanel() {
  const { currentTime, totalTime, isRunning, toggle, reset, setDuration, formatTime } = usePomodoro()
  const progress = useTimerStore((s) => s.progress)
  const [showCustom, setShowCustom] = useState(false)
  const [customVal, setCustomVal] = useState('')

  const pct = progress
  const activePreset = PRESETS.find((p) => p.minutes * 60 === totalTime)?.label ?? null
  const statusLabel = isRunning ? '航行中' : '準備起飛'
  const timeStr = formatTime(currentTime)

  const r = 96
  const len = Math.PI * r

  const handleCustomSubmit = () => {
    const n = parseInt(customVal, 10)
    if (!isNaN(n) && n > 0 && n <= 180) {
      setDuration(n)
      setShowCustom(false)
      setCustomVal('')
    }
  }

  return (
    <div style={{
      position: 'relative', borderRadius: 18, padding: 22,
      width: 300,
      background: `linear-gradient(155deg, ${hexA('#16294d', 0.62)}, ${hexA('#081428', 0.66)})`,
      border: `1px solid ${TC.glassBorder}`,
      boxShadow: `0 20px 50px ${hexA('#000000', 0.45)}, inset 0 1px 0 ${hexA('#ffffff', 0.08)}, 0 0 40px ${hexA(TC.cyan, 0.12)}`,
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      color: TC.textHi,
    }}>
      {/* top sheen */}
      <div style={{
        position: 'absolute', top: 0, left: 16, right: 16, height: 1,
        background: `linear-gradient(90deg, transparent, ${hexA(TC.cyan, 0.4)}, transparent)`,
      }} />

      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <Ico name="clock" size={16} color={TC.cyan} />
        <span style={{ fontFamily: TC.font, fontWeight: 700, letterSpacing: '0.18em', fontSize: 13, color: TC.textMid }}>
          任務計時
        </span>
      </div>

      {/* preset seg */}
      <div style={{
        display: 'flex', gap: 3, padding: 3, borderRadius: 12, width: '100%',
        background: hexA('#06101f', 0.7), border: `1px solid ${TC.glassBorder}`,
        marginBottom: 8,
      }}>
        {PRESETS.map((p) => {
          const active = activePreset === p.label
          return (
            <span
              key={p.label}
              onClick={() => { setDuration(p.minutes); setShowCustom(false) }}
              style={{
                flex: 1, textAlign: 'center', padding: '7px 0',
                borderRadius: 9, fontSize: 13, fontWeight: 700, fontFamily: TC.font,
                cursor: 'pointer', letterSpacing: '0.02em', whiteSpace: 'nowrap',
                background: active
                  ? `linear-gradient(180deg, ${hexA(TC.cyan, 0.9)}, ${hexA('#1f8fd6', 0.9)})`
                  : 'transparent',
                color: active ? '#04121f' : TC.textMid,
                boxShadow: active ? `0 4px 14px ${hexA(TC.cyan, 0.35)}` : 'none',
              }}
            >
              {p.label}
            </span>
          )
        })}
      </div>

      {/* custom duration button */}
      <button
        onClick={() => setShowCustom((v) => !v)}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          width: '100%', padding: '7px 12px', borderRadius: 11, cursor: 'pointer',
          fontFamily: TC.font, fontWeight: 600, fontSize: 12.5, letterSpacing: '0.02em',
          border: `1px solid ${showCustom ? hexA(TC.cyan, 0.5) : TC.glassBorder}`,
          background: showCustom ? hexA(TC.cyan, 0.16) : hexA('#0d1d38', 0.5),
          color: showCustom ? TC.ice : TC.textMid,
          boxShadow: `inset 0 1px 0 ${hexA('#ffffff', 0.05)}`,
          marginBottom: showCustom ? 8 : 18,
        }}
      >
        <Ico name="gear" size={14} color={showCustom ? TC.ice : TC.textMid} />
        自訂時長
      </button>

      {/* custom input */}
      {showCustom && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          <input
            type="number"
            min={1}
            max={180}
            value={customVal}
            onChange={(e) => setCustomVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCustomSubmit()}
            placeholder="分鐘"
            style={{
              flex: 1, padding: '7px 10px', borderRadius: 9,
              background: hexA('#06101f', 0.8), border: `1px solid ${TC.glassBorder}`,
              color: TC.textHi, fontFamily: TC.font, fontSize: 13,
              outline: 'none',
            }}
          />
          <button
            onClick={handleCustomSubmit}
            style={{
              padding: '7px 14px', borderRadius: 9, cursor: 'pointer',
              background: `linear-gradient(180deg, ${hexA(TC.cyan, 0.9)}, ${hexA('#1f8fd6', 0.9)})`,
              border: `1px solid ${hexA(TC.cyan, 0.55)}`,
              color: '#03101e', fontWeight: 700, fontFamily: TC.font, fontSize: 13,
            }}
          >
            確定
          </button>
        </div>
      )}

      {/* half-circle gauge */}
      <div style={{ position: 'relative', width: 220, height: 132, margin: '4px auto 16px' }}>
        <svg width="220" height="132" style={{ display: 'block' }}>
          <defs>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={TC.teal} />
              <stop offset="1" stopColor={TC.cyan} />
            </linearGradient>
            <filter id="gaugeGlow">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          {/* track arc */}
          <path
            d={`M14 124 A ${r} ${r} 0 0 1 ${14 + 2 * r} 124`}
            fill="none"
            stroke={hexA('#ffffff', 0.07)}
            strokeWidth="11"
            strokeLinecap="round"
          />
          {/* progress arc — glow layer */}
          <path
            d={`M14 124 A ${r} ${r} 0 0 1 ${14 + 2 * r} 124`}
            fill="none"
            stroke="url(#gaugeGrad)"
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray={len}
            strokeDashoffset={len * (1 - pct)}
            filter="url(#gaugeGlow)"
            opacity={0.85}
          />
          {/* progress arc — crisp layer */}
          <path
            d={`M14 124 A ${r} ${r} 0 0 1 ${14 + 2 * r} 124`}
            fill="none"
            stroke="url(#gaugeGrad)"
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray={len}
            strokeDashoffset={len * (1 - pct)}
          />
        </svg>
        <div style={{
          position: 'absolute', bottom: 4, left: 0, right: 0, textAlign: 'center',
        }}>
          <div style={{
            fontFamily: TC.mono, fontSize: 44, fontWeight: 700, color: TC.textHi,
            letterSpacing: '0.02em',
            textShadow: `0 0 24px ${hexA(TC.cyan, 0.5)}`,
          }}>
            {timeStr}
          </div>
          <div style={{
            fontSize: 11, color: TC.textDim, letterSpacing: '0.2em',
            fontFamily: TC.font, marginTop: 2,
          }}>
            {statusLabel}
          </div>
        </div>
      </div>

      {/* action row */}
      <div style={{ display: 'flex', gap: 10 }}>
        <button
          onClick={toggle}
          style={{
            flex: 1,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9,
            padding: '12px 22px', borderRadius: 12,
            border: `1px solid ${hexA(TC.cyan, 0.55)}`, cursor: 'pointer',
            background: `linear-gradient(180deg, ${hexA(TC.cyan, 0.95)}, ${hexA('#1f8fd6', 0.95)})`,
            color: '#03101e', fontWeight: 700, fontFamily: TC.font, fontSize: 15,
            letterSpacing: '0.02em',
            boxShadow: `0 8px 24px ${hexA(TC.cyan, 0.4)}, inset 0 1px 0 ${hexA('#ffffff', 0.5)}`,
            textShadow: `0 1px 0 ${hexA('#ffffff', 0.25)}`,
          }}
        >
          <Ico name={isRunning ? 'reset' : 'rocket'} size={16} color="#03101e" stroke={2} />
          {isRunning ? '暫停' : '出發'}
        </button>
        <button
          onClick={reset}
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            padding: '10px 16px', borderRadius: 11, cursor: 'pointer',
            fontFamily: TC.font, fontWeight: 600, fontSize: 14, letterSpacing: '0.02em',
            border: `1px solid ${TC.glassBorder}`,
            background: hexA('#0d1d38', 0.5),
            color: TC.textMid,
            boxShadow: `inset 0 1px 0 ${hexA('#ffffff', 0.05)}`,
          }}
        >
          <Ico name="reset" size={16} color={TC.textMid} />
          重設
        </button>
      </div>

      {/* note */}
      <div style={{
        marginTop: 16, paddingTop: 14,
        borderTop: `1px solid ${TC.glassBorder}`,
        fontSize: 11.5, color: TC.textDim, lineHeight: 1.6, fontFamily: TC.font,
      }}>
        任務進行中會出現隨機宇宙事件，途經星球即可收集宇宙幣。
      </div>
    </div>
  )
}
