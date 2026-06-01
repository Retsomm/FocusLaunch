import { useState, useMemo, type CSSProperties } from 'react'
import { TC, hexA } from '../design'
import { Ico } from './Ico'

// --- seeded PRNG so starfield is stable across re-renders ---
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface Star {
  x: number
  y: number
  size: number
  opacity: number
  color: string
  glow: boolean
}

function genStars(seed: number, count: number): Star[] {
  const rng = mulberry32(seed)
  const warmColors = ['#ffd9a0', '#bcd4ff', '#ffb38a']
  return Array.from({ length: count }, () => {
    const bright = rng()
    const isWarm = rng() > 0.78
    const warmPick = rng()
    const isGlow = bright > 0.88
    return {
      x: rng() * 100,
      y: rng() * 100,
      size: isGlow ? 2.6 : bright > 0.6 ? 1.8 : 1,
      opacity: 0.25 + bright * 0.75,
      color: isWarm ? warmColors[warmPick > 0.6 ? 0 : warmPick > 0.3 ? 1 : 2] : '#ffffff',
      glow: isGlow,
    }
  })
}

// CSS rocket component matching reference/ui.jsx Rocket
function CSSRocket({ h = 150 }: { h?: number }) {
  const w = h * 0.36
  return (
    <div style={{ position: 'relative', width: w, height: h }}>
      {/* nose cone */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: w * 0.5, height: h * 0.22,
        background: 'linear-gradient(100deg, #cfe6f7 0%, #f4fbff 35%, #9fbdd6 60%, #5d7790 100%)',
        clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
        filter: `drop-shadow(0 0 8px ${hexA(TC.cyan, 0.35)})`,
      }} />
      {/* body */}
      <div style={{
        position: 'absolute', top: h * 0.19, left: '50%', transform: 'translateX(-50%)',
        width: w * 0.5, height: h * 0.62,
        borderRadius: `${w * 0.12}px ${w * 0.12}px ${w * 0.18}px ${w * 0.18}px`,
        background: 'linear-gradient(90deg, #4a627a 0%, #aac6dc 22%, #f6fcff 46%, #cfe2f0 62%, #7d97ad 84%, #43586d 100%)',
        boxShadow: `inset 0 0 ${w * 0.2}px ${hexA('#000000', 0.25)}, 0 0 16px ${hexA(TC.cyan, 0.25)}`,
        overflow: 'hidden',
      }}>
        {/* window */}
        <div style={{
          position: 'absolute', top: '16%', left: '50%', transform: 'translateX(-50%)',
          width: w * 0.26, height: w * 0.26, borderRadius: '50%',
          background: `radial-gradient(circle at 35% 30%, ${TC.ice}, ${TC.cyan} 40%, #0c3a5c 85%)`,
          boxShadow: `inset 0 0 6px ${hexA('#000000', 0.6)}, 0 0 10px ${hexA(TC.cyan, 0.6)}`,
          border: `2px solid ${hexA('#dfeefb', 0.7)}`,
        }} />
        <div style={{ position: 'absolute', top: '52%', left: 0, right: 0, height: 2, background: hexA('#000000', 0.18) }} />
        <div style={{ position: 'absolute', top: '70%', left: 0, right: 0, height: 1, background: hexA('#000000', 0.12) }} />
      </div>
      {/* left fin */}
      <div style={{
        position: 'absolute', bottom: h * 0.06, left: '50%', transform: 'translateX(-160%)',
        width: w * 0.26, height: h * 0.2,
        background: 'linear-gradient(90deg, #2f4356, #6f8aa0)',
        clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
      }} />
      {/* right fin */}
      <div style={{
        position: 'absolute', bottom: h * 0.06, left: '50%', transform: 'translateX(60%)',
        width: w * 0.26, height: h * 0.2,
        background: 'linear-gradient(90deg, #6f8aa0, #2f4356)',
        clipPath: 'polygon(0 0, 100% 100%, 0 100%)',
      }} />
      {/* nozzle */}
      <div style={{
        position: 'absolute', bottom: h * 0.02, left: '50%', transform: 'translateX(-50%)',
        width: w * 0.34, height: h * 0.07, borderRadius: '4px 4px 8px 8px',
        background: 'linear-gradient(90deg, #2a3a49, #8298ab 50%, #2a3a49)',
      }} />
      {/* flame */}
      <div style={{
        position: 'absolute', bottom: -h * 0.16, left: '50%', transform: 'translateX(-50%)',
        width: w * 0.4, height: h * 0.22,
        borderRadius: '50% 50% 50% 50% / 30% 30% 70% 70%',
        background: `radial-gradient(ellipse at 50% 20%, #ffffff 0%, ${TC.ice} 18%, ${TC.cyan} 45%, ${TC.blue} 70%, transparent 90%)`,
        filter: 'blur(2px)', opacity: 0.92,
      }} />
    </div>
  )
}

// HUD corner bracket
function Bracket({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  const m = 26
  const s = 34
  const base: CSSProperties = {
    position: 'absolute', width: s, height: s,
    borderColor: hexA(TC.cyan, 0.5), pointerEvents: 'none',
  }
  const map: Record<string, CSSProperties> = {
    tl: { top: m, left: m, borderTop: '2px solid', borderLeft: '2px solid', borderTopLeftRadius: 8 },
    tr: { top: m, right: m, borderTop: '2px solid', borderRight: '2px solid', borderTopRightRadius: 8 },
    bl: { bottom: m, left: m, borderBottom: '2px solid', borderLeft: '2px solid', borderBottomLeftRadius: 8 },
    br: { bottom: m, right: m, borderBottom: '2px solid', borderRight: '2px solid', borderBottomRightRadius: 8 },
  }
  return <div style={{ ...base, ...map[pos] }} />
}

interface Props {
  onStart: () => void
}

export function SplashScreen({ onStart }: Props) {
  const [fading, setFading] = useState(false)
  const stars = useMemo(() => genStars(11, 204), [])

  const handleStart = () => {
    setFading(true)
    setTimeout(onStart, 550)
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 50,
        overflow: 'hidden',
        background: `radial-gradient(ellipse 120% 90% at 50% -10%, ${TC.void2} 0%, ${TC.void1} 45%, ${TC.void0} 100%)`,
        transition: 'opacity 500ms',
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      {/* Starfield */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} aria-hidden>
        <defs>
          <filter id="starGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {stars.map((s, i) => (
          <circle
            key={i}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.size}
            fill={s.color}
            opacity={s.opacity}
            filter={s.glow ? 'url(#starGlow)' : undefined}
          />
        ))}
      </svg>

      {/* Nebula 1 — left, cyanDim + blue */}
      <div style={{
        position: 'absolute', left: '22%', top: '28%',
        width: 620, height: 460,
        transform: 'translate(-50%,-50%)',
        filter: 'blur(70px)', opacity: 0.35, pointerEvents: 'none',
        background: `radial-gradient(ellipse 60% 50% at 40% 45%, ${hexA(TC.cyanDim, 0.9)}, transparent 70%),
                     radial-gradient(ellipse 50% 40% at 65% 60%, ${hexA(TC.blue, 0.7)}, transparent 65%)`,
      }} />
      {/* Nebula 2 — right, teal + cyan */}
      <div style={{
        position: 'absolute', left: '80%', top: '22%',
        width: 520, height: 400,
        transform: 'translate(-50%,-50%) rotate(30deg)',
        filter: 'blur(80px)', opacity: 0.22, pointerEvents: 'none',
        background: `radial-gradient(ellipse 60% 50% at 40% 45%, ${hexA(TC.teal, 0.9)}, transparent 70%),
                     radial-gradient(ellipse 50% 40% at 65% 60%, ${hexA(TC.cyan, 0.7)}, transparent 65%)`,
      }} />

      {/* Horizon planet — 1500px sphere, only top edge visible */}
      <div style={{
        position: 'absolute', left: '50%', top: '155%',
        width: 1500, height: 1500,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
      }}>
        {/* atmosphere glow */}
        <div style={{
          position: 'absolute',
          inset: -1500 * 0.12,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${hexA(TC.cyan, 0.28)} 0%, ${hexA(TC.cyan, 0.08)} 35%, transparent 68%)`,
        }} />
        {/* planet body */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: `radial-gradient(circle at 42% 20%, #15405f 0%, #0a263c 42%, #03101d 78%, #02060d 100%)`,
          boxShadow: `inset -90px -120px 450px rgba(0,0,0,0.85), inset 60px 75px 210px ${hexA(TC.cyan, 0.35)}`,
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%', mixBlendMode: 'overlay', opacity: 0.5,
            background: `radial-gradient(ellipse 60% 18% at 40% 30%, ${hexA('#ffffff', 0.4)}, transparent 60%),
                         radial-gradient(ellipse 70% 22% at 55% 62%, ${hexA('#000000', 0.5)}, transparent 70%)`,
          }} />
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            boxShadow: `inset 45px 45px 90px ${hexA(TC.cyan, 0.55)}`,
          }} />
        </div>
      </div>

      {/* Small companion planet — top right */}
      <div style={{
        position: 'absolute', left: '83%', top: '64%',
        width: 70, height: 70,
        transform: 'translate(-50%, -50%)',
        filter: 'blur(0.5px)', opacity: 0.9, pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute',
          inset: -70 * 0.5,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${hexA(TC.teal, 0.28)} 0%, ${hexA(TC.teal, 0.08)} 35%, transparent 68%)`,
        }} />
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: `radial-gradient(circle at 32% 28%, #2a5878 0%, #123246 42%, #06121f 78%, #02060d 100%)`,
          boxShadow: `inset -4px -6px 21px rgba(0,0,0,0.85), inset 3px 4px 10px ${hexA(TC.teal, 0.35)}`,
        }} />
      </div>

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 90% 80% at 50% 45%, transparent 50%, ${hexA('#000000', 0.55)} 100%)`,
      }} />

      {/* Main content column */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 5,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 30,
      }}>
        {/* Rocket with halo */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 220, height: 220, borderRadius: '50%',
            background: `radial-gradient(circle, ${hexA(TC.cyan, 0.22)}, transparent 68%)`,
          }} />
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 200, height: 200, borderRadius: '50%',
            border: `1px solid ${hexA(TC.cyan, 0.25)}`,
          }} />
          <CSSRocket h={150} />
        </div>

        {/* Title */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: TC.font, fontWeight: 800, fontSize: 62, lineHeight: 1,
            letterSpacing: '0.16em', paddingLeft: '0.16em',
            background: `linear-gradient(180deg, #ffffff, ${TC.ice} 55%, ${TC.cyan})`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            textShadow: undefined,
            filter: `drop-shadow(0 0 36px ${hexA(TC.cyan, 0.55)}) drop-shadow(0 2px 4px ${hexA('#000000', 0.6)})`,
          }}>宇宙任務</div>
          <div style={{
            marginTop: 16, fontSize: 13, color: TC.textMid,
            letterSpacing: '0.4em', fontFamily: TC.font, paddingLeft: '0.4em',
          }}>深度專注 · 探索宇宙</div>
        </div>

        {/* CTA button */}
        <button
          onClick={handleStart}
          style={{
            marginTop: 10,
            display: 'inline-flex', alignItems: 'center', gap: 9,
            padding: '15px 30px', borderRadius: 12,
            border: `1px solid ${hexA(TC.cyan, 0.55)}`, cursor: 'pointer',
            background: `linear-gradient(180deg, ${hexA(TC.cyan, 0.95)}, ${hexA('#1f8fd6', 0.95)})`,
            color: '#03101e', fontWeight: 700, fontFamily: TC.font, fontSize: 17,
            letterSpacing: '0.02em',
            boxShadow: `0 8px 24px ${hexA(TC.cyan, 0.4)}, inset 0 1px 0 ${hexA('#ffffff', 0.5)}`,
            textShadow: `0 1px 0 ${hexA('#ffffff', 0.25)}`,
          }}
        >
          <Ico name="rocket" size={19} color="#03101e" stroke={2} />
          開始專注
        </button>

        {/* Hint */}
        <div style={{ fontSize: 13, color: TC.textDim, letterSpacing: '0.18em', fontFamily: TC.font }}>
          按下出發，展開 25 分鐘的深空航行
        </div>
      </div>

      {/* HUD corner brackets */}
      <Bracket pos="tl" />
      <Bracket pos="tr" />
      <Bracket pos="bl" />
      <Bracket pos="br" />
    </div>
  )
}
