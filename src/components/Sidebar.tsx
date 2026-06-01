import { useState, useEffect } from 'react'
import { TimerSelector } from './TimerSelector'
import { PomodoroTimer } from './PomodoroTimer'
import { ControlPanel } from './ControlPanel'

type TabMode = 'space' | 'stopwatch'

interface SidebarProps {
  tab: TabMode
}

export function Sidebar({ tab }: SidebarProps) {
  const [open, setOpen] = useState(true)
  const [animated, setAnimated] = useState(false)

  // Delay enabling width transition so initial render has no animation
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimated(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const toggle = () => {
    setOpen((v) => !v)
    setTimeout(() => window.dispatchEvent(new Event('resize')), 320)
  }

  return (
    <div className="flex shrink-0 h-full">
      {/* Toggle tab — always visible */}
      <button
        onClick={toggle}
        title={open ? '收合側邊欄' : '展開側邊欄'}
        className="w-5 flex items-center justify-center bg-white/5 hover:bg-white/10 border-l border-white/10 text-white/40 hover:text-white/80 transition-colors text-xs"
      >
        {open ? '›' : '‹'}
      </button>

      {/* Sidebar content — collapses horizontally */}
      <div
        style={{
          width: open ? '280px' : '0px',
          transition: animated ? 'width 300ms cubic-bezier(0.4,0,0.2,1)' : 'none',
        }}
        className="overflow-hidden shrink-0"
      >
        <div className="w-[280px] h-full flex flex-col items-center gap-4 px-4 py-5 bg-black/20 border-l border-white/10 overflow-y-auto">
          {tab === 'space' ? (
            <>
              <span className="text-xs text-white/40 uppercase tracking-widest self-start">
                任務計時
              </span>
              <TimerSelector />
              <PomodoroTimer />
            </>
          ) : (
            <>
              <span className="text-xs text-white/40 uppercase tracking-widest self-start">
                碼表
              </span>
              <ControlPanel />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
