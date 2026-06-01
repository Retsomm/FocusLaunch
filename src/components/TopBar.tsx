import { useState, useEffect, type ReactNode } from 'react'
import { TC, hexA } from '../design'
import { Ico } from './Ico'
import { useTimerStore } from '../stores/timerStore'

type TabMode = 'space' | 'stopwatch'

interface TopBarProps {
  tab: TabMode
  onTabChange: (tab: TabMode) => void
  onTodoOpen: () => void
  onShopOpen: () => void
}

function SystemClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`
}

export function TopBar({ tab, onTabChange, onTodoOpen, onShopOpen }: TopBarProps) {
  const coins = useTimerStore((s) => s.coins)
  const totalPomodoros = useTimerStore((s) => s.totalPomodoros)
  const clockStr = SystemClock()

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, zIndex: 8, height: 56,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 18px',
      background: `linear-gradient(180deg, ${hexA('#06101f', 0.85)}, ${hexA('#06101f', 0.35)})`,
      borderBottom: `1px solid ${TC.glassBorder}`,
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
    }}>
      {/* Left: status dot + clock */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 9, height: 9, borderRadius: '50%',
            background: TC.teal, boxShadow: `0 0 10px ${TC.teal}`,
          }} />
          <span style={{ fontFamily: TC.mono, fontSize: 16, color: TC.ice, fontWeight: 700, letterSpacing: '0.04em' }}>
            {clockStr}
          </span>
        </div>
        <span style={{ fontSize: 12, color: TC.textDim, letterSpacing: '0.16em', fontFamily: TC.font }}>
          系統時間
        </span>
      </div>

      {/* Center: explored + coins pills */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Pill icon="globe" color={TC.teal}>{`已探索 ${totalPomodoros}`}</Pill>
        <Pill icon="coin" color={TC.gold}>{String(coins)}</Pill>
      </div>

      {/* Right: nav buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <GhostNavBtn icon="list" onClick={onTodoOpen}>待辦清單</GhostNavBtn>
        <GhostNavBtn icon="cart" onClick={onShopOpen}>火箭升級商店</GhostNavBtn>
        <GhostNavBtn icon="rocket" active={tab === 'space'} onClick={() => onTabChange('space')}>太空</GhostNavBtn>
        <GhostNavBtn icon="clock" active={tab === 'stopwatch'} onClick={() => onTabChange('stopwatch')}>碼表</GhostNavBtn>
      </div>
    </div>
  )
}

// --- internal sub-components ---

type IcoName = Parameters<typeof Ico>[0]['name']

function Pill({ children, color, icon }: { children: ReactNode; color: string; icon: IcoName }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '5px 11px', borderRadius: 999,
      background: hexA(color, 0.14), border: `1px solid ${hexA(color, 0.32)}`,
      color: color, fontSize: 12.5, fontWeight: 700, fontFamily: TC.font, letterSpacing: '0.03em',
    }}>
      <Ico name={icon} size={13} color={color} />
      {children}
    </span>
  )
}

function GhostNavBtn({
  children, icon, active = false, onClick,
}: {
  children: ReactNode
  icon: IcoName
  active?: boolean
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        padding: '7px 12px', borderRadius: 11, cursor: 'pointer',
        fontFamily: TC.font, fontWeight: 600, fontSize: 12.5, letterSpacing: '0.02em',
        border: `1px solid ${active ? hexA(TC.cyan, 0.5) : TC.glassBorder}`,
        background: active ? hexA(TC.cyan, 0.16) : hexA('#0d1d38', 0.5),
        color: active ? TC.ice : TC.textMid,
        boxShadow: active
          ? `0 0 18px ${hexA(TC.cyan, 0.22)}, inset 0 1px 0 ${hexA('#ffffff', 0.08)}`
          : `inset 0 1px 0 ${hexA('#ffffff', 0.05)}`,
      }}
    >
      <Ico name={icon} size={14} color={active ? TC.ice : TC.textMid} />
      {children}
    </button>
  )
}
