// final.jsx — the user's chosen final combination:
// Start A (居中任務) + HUD A (經典右側塢) + Timer V3 (半圓儀表)
// Uses window.SpaceScene/Planet/Nebula/Rocket/GlassPanel/PrimaryBtn/GhostBtn/Pill/Seg/Ico/BG
// + GameBackdrop/TopBar from game-hud.jsx, StartA from start-screens.jsx

// Timer panel using the V3 half-circle gauge, full controls (for the dock).
function TimerPanelGauge({ value = '25:00', label = '準備起飛', pct = 0 }) {
  const r = 96, len = Math.PI * r; // semicircle arc length
  return (
    <GlassPanel pad={22} glow style={{ width: 300 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <Ico name="clock" size={16} color={BG.cyan} />
        <span style={{ fontFamily: BG.font, fontWeight: 700, letterSpacing: '0.18em', fontSize: 13, color: BG.textMid }}>任務計時</span>
      </div>
      <Seg options={['25 分', '15 分', '5 分']} value="25 分" style={{ width: '100%', justifyContent: 'space-between', marginBottom: 8 }} />
      <GhostBtn size="sm" icon="gear" style={{ width: '100%', justifyContent: 'center', marginBottom: 18 }}>自訂時長</GhostBtn>
      {/* half-circle gauge */}
      <div style={{ position: 'relative', width: 220, height: 132, margin: '4px auto 16px' }}>
        <svg width="220" height="132" style={{ display: 'block' }}>
          <defs>
            <linearGradient id="fgauge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={BG.teal} /><stop offset="1" stopColor={BG.cyan} /></linearGradient>
            <filter id="fgglow"><feGaussianBlur stdDeviation="3" /></filter>
          </defs>
          <path d={`M14 124 A ${r} ${r} 0 0 1 ${14 + 2 * r} 124`} fill="none" stroke={hexA('#fff', 0.07)} strokeWidth="11" strokeLinecap="round" />
          <path d={`M14 124 A ${r} ${r} 0 0 1 ${14 + 2 * r} 124`} fill="none" stroke="url(#fgauge)" strokeWidth="11" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - pct)} filter="url(#fgglow)" opacity="0.85" />
          <path d={`M14 124 A ${r} ${r} 0 0 1 ${14 + 2 * r} 124`} fill="none" stroke="url(#fgauge)" strokeWidth="11" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - pct)} />
        </svg>
        <div style={{ position: 'absolute', bottom: 4, left: 0, right: 0, textAlign: 'center' }}>
          <div style={{ fontFamily: BG.mono, fontSize: 44, fontWeight: 700, color: BG.textHi, letterSpacing: '0.02em', textShadow: `0 0 24px ${hexA(BG.cyan, 0.5)}` }}>{value}</div>
          <div style={{ fontSize: 11, color: BG.textDim, letterSpacing: '0.2em', fontFamily: BG.font, marginTop: 2 }}>{label}</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <PrimaryBtn icon="rocket" style={{ flex: 1, justifyContent: 'center' }}>出發</PrimaryBtn>
        <GhostBtn icon="reset" style={{ justifyContent: 'center' }}>重設</GhostBtn>
      </div>
      <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${BG.glassBorder}`, fontSize: 11.5, color: BG.textDim, lineHeight: 1.6, fontFamily: BG.font }}>
        任務進行中會出現隨機宇宙事件，途經星球即可收集宇宙幣。
      </div>
    </GlassPanel>
  );
}

// Final HUD: classic right dock layout + half-circle gauge timer
function HudFinal() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameBackdrop seed={17} />
      <TopBar />
      <div style={{ position: 'absolute', top: 72, right: 18, zIndex: 8 }}><TimerPanelGauge pct={0} /></div>
      <div style={{ position: 'absolute', bottom: 14, left: 18, zIndex: 8, display: 'flex', gap: 8 }}>
        <Pill icon="bolt" color={BG.cyan}>引擎待命</Pill>
        <Pill icon="target" color={BG.steel}>座標 KEPLER-9</Pill>
      </div>
    </div>
  );
}

Object.assign(window, { TimerPanelGauge, HudFinal });
