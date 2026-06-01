// game-hud.jsx — in-mission HUD variations (top bar + timer panel)
// Uses window.SpaceScene/Planet/Nebula/Rocket/GlassPanel/PrimaryBtn/GhostBtn/Pill/Seg/TimerRing/Ico/BG

// shared scene used behind the HUD
function GameBackdrop({ seed = 17, rocketH = 150, children }) {
  return (
    <SpaceScene seed={seed} w={1280} h={720}>
      <Nebula x="22%" y="32%" w={560} h={420} color={BG.cyanDim} color2={BG.blue} opacity={0.3} blur={70} />
      <Nebula x="76%" y="26%" w={520} h={380} color="#7a3a6a" color2={BG.blue} opacity={0.2} blur={80} />
      <Planet size={300} x="86%" y="92%" base="#1c4f73" mid="#0b2c47" dark="#04121f" atmo={BG.cyan} glow={BG.cyan} ring ringColor={BG.steel} ringTilt={76} z={1} opacity={0.95} />
      <Planet size={64} x="60%" y="22%" base="#2a5273" mid="#11293c" dark="#05101b" atmo={BG.teal} glow={BG.teal} z={1} opacity={0.8} blur={0.4} />
      {/* flying rocket */}
      <div style={{ position: 'absolute', left: '40%', bottom: '6%', transform: 'rotate(-6deg)', zIndex: 2 }}><Rocket h={rocketH} /></div>
      {children}
    </SpaceScene>
  );
}

// ---- top bar (refined) ----
function TopBar({ compact = false }) {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, zIndex: 8, height: 56,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px',
      background: `linear-gradient(180deg, ${hexA('#06101f', 0.85)}, ${hexA('#06101f', 0.35)})`,
      borderBottom: `1px solid ${BG.glassBorder}`, backdropFilter: 'blur(10px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 9, height: 9, borderRadius: '50%', background: BG.teal, boxShadow: `0 0 10px ${BG.teal}` }} />
          <span style={{ fontFamily: BG.mono, fontSize: 16, color: BG.ice, fontWeight: 700, letterSpacing: '0.04em' }}>19:03:18</span>
        </div>
        <span style={{ fontSize: 12, color: BG.textDim, letterSpacing: '0.16em', fontFamily: BG.font }}>系統時間</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Pill icon="globe" color={BG.teal}>已探索 0</Pill>
        <Pill icon="coin" color="#ffd27a">0</Pill>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <GhostBtn size="sm" icon="list">待辦清單</GhostBtn>
        <GhostBtn size="sm" icon="cart">火箭升級商店</GhostBtn>
        <GhostBtn size="sm" icon="rocket" active>太空</GhostBtn>
        <GhostBtn size="sm" icon="clock">碼表</GhostBtn>
      </div>
    </div>
  );
}

// ---- timer panel (full, for side dock) ----
function TimerPanel({ pct = 0, value = '25:00', label = '準備起飛' }) {
  return (
    <GlassPanel pad={22} glow style={{ width: 300 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
        <Ico name="clock" size={16} color={BG.cyan} />
        <span style={{ fontFamily: BG.font, fontWeight: 700, letterSpacing: '0.18em', fontSize: 13, color: BG.textMid }}>任務計時</span>
      </div>
      <Seg options={['25 分', '15 分', '5 分']} value="25 分" style={{ width: '100%', justifyContent: 'space-between', marginBottom: 8 }} />
      <GhostBtn size="sm" icon="gear" style={{ width: '100%', justifyContent: 'center', marginBottom: 22 }}>自訂時長</GhostBtn>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
        <TimerRing size={188} value={value} label={label} pct={pct} />
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <PrimaryBtn icon="rocket" style={{ flex: 1, justifyContent: 'center' }}>出發</PrimaryBtn>
        <GhostBtn icon="reset" style={{ justifyContent: 'center' }}>重設</GhostBtn>
      </div>
      <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${BG.glassBorder}`, fontSize: 11.5, color: BG.textDim, lineHeight: 1.6, fontFamily: BG.font }}>
        任務進行中會出現隨機宇宙事件，途經星球即可收集宇宙幣。
      </div>
    </GlassPanel>
  );
}

// A — refined classic (top bar + right dock), the safe upgrade of current
function HudA() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameBackdrop seed={17} />
      <TopBar />
      <div style={{ position: 'absolute', top: 72, right: 18, zIndex: 8 }}><TimerPanel pct={0} /></div>
      <div style={{ position: 'absolute', bottom: 14, left: 18, zIndex: 8, display: 'flex', gap: 8 }}>
        <Pill icon="bolt" color={BG.cyan}>引擎待命</Pill>
        <Pill icon="target" color={BG.steel}>座標 KEPLER-9</Pill>
      </div>
    </div>
  );
}

// B — running mission state (timer counting, telemetry strip)
function HudB() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameBackdrop seed={29} rocketH={170} />
      <TopBar />
      {/* left mission log */}
      <div style={{ position: 'absolute', top: 72, left: 18, zIndex: 8, width: 230 }}>
        <GlassPanel pad={16}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Ico name="list" size={15} color={BG.teal} />
            <span style={{ fontFamily: BG.font, fontWeight: 700, letterSpacing: '0.16em', fontSize: 12, color: BG.textMid }}>航行日誌</span>
          </div>
          {[['T+02:14', '通過冰巨星帶', BG.cyan], ['T+05:40', '收集宇宙幣 ×3', '#ffd27a'], ['T+08:02', '偵測到隨機事件', BG.teal]].map(([t, d, c], i) => (
            <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: i < 2 ? `1px solid ${hexA('#fff', 0.05)}` : 'none' }}>
              <span style={{ fontFamily: BG.mono, fontSize: 11, color: c, flex: 'none', width: 52 }}>{t}</span>
              <span style={{ fontSize: 12, color: BG.textMid, fontFamily: BG.font }}>{d}</span>
            </div>
          ))}
        </GlassPanel>
      </div>
      <div style={{ position: 'absolute', top: 72, right: 18, zIndex: 8 }}><TimerPanel pct={0.42} value="14:28" label="航行中" /></div>
      {/* bottom telemetry */}
      <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', zIndex: 8 }}>
        <GlassPanel pad={0} style={{ display: 'flex', overflow: 'hidden' }}>
          {[['速度', '7.9 km/s'], ['高度', '420 km'], ['燃料', '78%'], ['里程', '1,204 ly']].map(([k, v], i) => (
            <div key={k} style={{ padding: '10px 22px', textAlign: 'center', borderLeft: i ? `1px solid ${BG.glassBorder}` : 'none' }}>
              <div style={{ fontSize: 10, color: BG.textDim, letterSpacing: '0.14em', fontFamily: BG.font }}>{k}</div>
              <div style={{ fontFamily: BG.mono, fontSize: 15, color: BG.ice, marginTop: 3, fontWeight: 700 }}>{v}</div>
            </div>
          ))}
        </GlassPanel>
      </div>
    </div>
  );
}

// C — immersive bottom-docked console (minimal chrome)
function HudC() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameBackdrop seed={51} rocketH={160} />
      {/* minimal top */}
      <div style={{ position: 'absolute', top: 18, left: 22, right: 22, zIndex: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: BG.teal, boxShadow: `0 0 10px ${BG.teal}` }} />
          <span style={{ fontFamily: BG.mono, fontSize: 15, color: BG.ice, fontWeight: 700 }}>19:03:18</span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Pill icon="globe" color={BG.teal}>0</Pill>
          <Pill icon="coin" color="#ffd27a">0</Pill>
          <GhostBtn size="sm" icon="list">待辦</GhostBtn>
          <GhostBtn size="sm" icon="cart">商店</GhostBtn>
        </div>
      </div>
      {/* bottom console */}
      <div style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 8, width: 720 }}>
        <GlassPanel pad={20} glow style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <TimerRing size={130} value="25:00" label="準備起飛" pct={0} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ fontFamily: BG.font, fontWeight: 700, letterSpacing: '0.18em', fontSize: 13, color: BG.textMid }}>任務計時</span>
              <GhostBtn size="sm" icon="gear">自訂</GhostBtn>
            </div>
            <Seg options={['25 分', '15 分', '5 分']} value="25 分" style={{ width: '100%', justifyContent: 'space-between', marginBottom: 16 }} />
            <div style={{ display: 'flex', gap: 10 }}>
              <PrimaryBtn icon="rocket" size="lg" style={{ flex: 1, justifyContent: 'center' }}>出發</PrimaryBtn>
              <GhostBtn size="md" icon="reset">重設</GhostBtn>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

Object.assign(window, { HudA, HudB, HudC, GameBackdrop, TopBar, TimerPanel });
