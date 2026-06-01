import { TC, hexA } from '../design'
import { usePomodoro } from '../hooks/usePomodoro'
import { useTimerStore } from '../stores/timerStore'
import { Ico } from './Ico'

export function ControlPanel() {
  const { stopwatchTime, stopwatchRunning, setStopwatchRunning, formatTime } = usePomodoro()
  const setStopwatchTime = useTimerStore((s) => s.setStopwatchTime)

  const toggle = () => setStopwatchRunning(!stopwatchRunning)
  const resetSw = () => {
    setStopwatchRunning(false)
    setStopwatchTime(0)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <div style={{
        fontFamily: TC.mono, fontSize: 40, fontWeight: 700, color: TC.textHi,
        letterSpacing: '0.02em', textShadow: `0 0 20px ${hexA(TC.teal, 0.5)}`,
      }}>
        {formatTime(stopwatchTime)}
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button
          onClick={toggle}
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            padding: '12px 22px', borderRadius: 12,
            border: `1px solid ${hexA(TC.teal, 0.55)}`, cursor: 'pointer',
            background: `linear-gradient(180deg, ${hexA(TC.teal, 0.9)}, ${hexA('#1a9e94', 0.9)})`,
            color: '#021a18', fontWeight: 700, fontFamily: TC.font, fontSize: 15,
            boxShadow: `0 8px 24px ${hexA(TC.teal, 0.35)}, inset 0 1px 0 ${hexA('#ffffff', 0.4)}`,
          }}
        >
          <Ico name={stopwatchRunning ? 'reset' : 'play'} size={16} color="#021a18" stroke={2} />
          {stopwatchRunning ? '暫停' : '開始'}
        </button>
        <button
          onClick={resetSw}
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            padding: '10px 16px', borderRadius: 11, cursor: 'pointer',
            fontFamily: TC.font, fontWeight: 600, fontSize: 14,
            border: `1px solid ${TC.glassBorder}`,
            background: hexA('#0d1d38', 0.5),
            color: TC.textMid,
          }}
        >
          <Ico name="reset" size={16} color={TC.textMid} />
          重設
        </button>
      </div>
    </div>
  )
}
