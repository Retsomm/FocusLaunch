import { useState, type ReactNode } from 'react'
import { PhaserGame } from './game/PhaserGame'
import { ShopPanel } from './components/ShopPanel'
import { CompletionModal } from './components/CompletionModal'
import { SplashScreen } from './components/SplashScreen'
import { TodoPanel } from './components/TodoPanel'
import { TopBar } from './components/TopBar'
import { TimerPanel } from './components/TimerPanel'
import { ControlPanel } from './components/ControlPanel'
import { TC, hexA } from './design'
import { Ico } from './components/Ico'
import { useTimerStore } from './stores/timerStore'

type TabMode = 'space' | 'stopwatch'

export default function App() {
  const [tab, setTab] = useState<TabMode>('space')
  const [shopOpen, setShopOpen] = useState(false)
  const [todoOpen, setTodoOpen] = useState(false)
  const [started, setStarted] = useState(false)
  const showCompletionModal = useTimerStore((s) => s.showCompletionModal)
  const isRunning = useTimerStore((s) => s.isRunning)

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: TC.void0 }}>
      {/* Phaser canvas — full-screen background */}
      <PhaserGame style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />

      {/* TopBar HUD */}
      <TopBar
        tab={tab}
        onTabChange={setTab}
        onTodoOpen={() => setTodoOpen(true)}
        onShopOpen={() => setShopOpen(true)}
      />

      {/* Right side panel: timer (space) or stopwatch */}
      <div style={{ position: 'absolute', top: 72, right: 18, zIndex: 8 }}>
        {tab === 'space' ? <TimerPanel /> : <StopwatchPanel />}
      </div>

      {/* Bottom-left status pills */}
      <div style={{
        position: 'absolute', bottom: 14, left: 18, zIndex: 8,
        display: 'flex', gap: 8,
      }}>
        <StatusPill icon="bolt" color={TC.cyan}>{isRunning ? '航行中' : '引擎待命'}</StatusPill>
        <StatusPill icon="target" color={TC.steel}>座標 KEPLER-9</StatusPill>
      </div>

      {/* Modals */}
      {shopOpen && <ShopPanel onClose={() => setShopOpen(false)} />}
      {todoOpen && <TodoPanel onClose={() => setTodoOpen(false)} />}
      {showCompletionModal && <CompletionModal />}

      {/* Splash screen — on top; unmounts after fade */}
      {!started && <SplashScreen onStart={() => setStarted(true)} />}
    </div>
  )
}

function StatusPill({ children, color, icon }: {
  children: ReactNode
  color: string
  icon: Parameters<typeof Ico>[0]['name']
}) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '5px 11px', borderRadius: 999,
      background: hexA(color, 0.14), border: `1px solid ${hexA(color, 0.32)}`,
      color: color, fontSize: 12.5, fontWeight: 700,
      fontFamily: TC.font, letterSpacing: '0.03em',
    }}>
      <Ico name={icon} size={13} color={color} />
      {children}
    </span>
  )
}

function StopwatchPanel() {
  return (
    <div style={{
      position: 'relative', borderRadius: 18, padding: 22, width: 300,
      background: `linear-gradient(155deg, ${hexA('#16294d', 0.62)}, ${hexA('#081428', 0.66)})`,
      border: `1px solid ${TC.glassBorder}`,
      boxShadow: `0 20px 50px ${hexA('#000000', 0.45)}, inset 0 1px 0 ${hexA('#ffffff', 0.08)}`,
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      color: TC.textHi,
    }}>
      {/* top sheen */}
      <div style={{
        position: 'absolute', top: 0, left: 16, right: 16, height: 1,
        background: `linear-gradient(90deg, transparent, ${hexA(TC.cyan, 0.4)}, transparent)`,
      }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <Ico name="clock" size={16} color={TC.cyan} />
        <span style={{ fontFamily: TC.font, fontWeight: 700, letterSpacing: '0.18em', fontSize: 13, color: TC.textMid }}>
          碼表
        </span>
      </div>
      <ControlPanel />
    </div>
  )
}
