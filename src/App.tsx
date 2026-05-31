import { useState } from 'react'
import { PhaserGame } from './game/PhaserGame'
import { ClockDisplay } from './components/ClockDisplay'
import { PomodoroTimer } from './components/PomodoroTimer'
import { TimerSelector } from './components/TimerSelector'
import { ControlPanel } from './components/ControlPanel'
import { CoinDisplay } from './components/CoinDisplay'
import { ShopPanel } from './components/ShopPanel'

type TabMode = 'space' | 'stopwatch'

export default function App() {
  const [tab, setTab] = useState<TabMode>('space')
  const [shopOpen, setShopOpen] = useState(false)

  return (
    <div className="min-h-screen bg-linear-to-b from-[#000010] to-[#0a0820] text-white flex flex-col select-none overflow-hidden">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
        <ClockDisplay />
        <CoinDisplay />
        <div className="flex gap-2">
          <TabBtn active={tab === 'space'} onClick={() => setTab('space')}>
            🚀 太空
          </TabBtn>
          <TabBtn active={tab === 'stopwatch'} onClick={() => setTab('stopwatch')}>
            ⏱ 碼表
          </TabBtn>
        </div>
      </header>

      {/* Phaser canvas */}
      <div className="relative bg-black/30">
        <PhaserGame className="w-full" />
        {/* Hint overlay when timer not running */}
        <TimerHint tab={tab} />
      </div>

      {/* Bottom panel */}
      <div className="flex-1 flex flex-col items-center justify-center gap-4 px-4 py-5">
        {tab === 'space' ? (
          <>
            <TimerSelector />
            <PomodoroTimer />
            <button
              onClick={() => setShopOpen(true)}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/30 transition-all"
            >
              🛸 火箭升級商店
            </button>
          </>
        ) : (
          <ControlPanel />
        )}
      </div>

      {/* Shop overlay */}
      {shopOpen && <ShopPanel onClose={() => setShopOpen(false)} />}
    </div>
  )
}

function TabBtn({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-sm font-medium transition-all
        ${active ? 'bg-indigo-500 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}
    >
      {children}
    </button>
  )
}

function TimerHint({ tab }: { tab: TabMode }) {
  if (tab !== 'space') return null
  return (
    <div className="absolute bottom-2 right-3 text-[10px] text-white/25 pointer-events-none">
      番茄鐘進行中會出現隨機宇宙事件，點擊收集宇宙幣
    </div>
  )
}
