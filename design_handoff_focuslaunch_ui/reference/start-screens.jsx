// start-screens.jsx — start screen ("宇宙任務") variations
// Uses window.SpaceScene/Planet/Nebula/Rocket/GlassPanel/PrimaryBtn/GhostBtn/Pill/Ico/BG

// shared title treatment
function MissionTitle({ size = 64, sub = '深度專注 · 探索宇宙' }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: BG.font, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: '0.16em',
        color: BG.textHi, textShadow: `0 0 36px ${hexA(BG.cyan, 0.55)}, 0 2px 4px ${hexA('#000', 0.6)}`,
        background: `linear-gradient(180deg, #ffffff, ${BG.ice} 55%, ${BG.cyan})`,
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', paddingLeft: '0.16em',
      }}>宇宙任務</div>
      <div style={{ marginTop: 16, fontSize: size * 0.22, color: BG.textMid, letterSpacing: '0.4em', fontFamily: BG.font, paddingLeft: '0.4em' }}>{sub}</div>
    </div>
  );
}

// corner HUD bracket
function Bracket({ pos, c = BG.cyan, s = 34 }) {
  const base = { position: 'absolute', width: s, height: s, borderColor: hexA(c, 0.5), pointerEvents: 'none' };
  const m = 26;
  const map = {
    tl: { top: m, left: m, borderTop: '2px solid', borderLeft: '2px solid', borderTopLeftRadius: 8 },
    tr: { top: m, right: m, borderTop: '2px solid', borderRight: '2px solid', borderTopRightRadius: 8 },
    bl: { bottom: m, left: m, borderBottom: '2px solid', borderLeft: '2px solid', borderBottomLeftRadius: 8 },
    br: { bottom: m, right: m, borderBottom: '2px solid', borderRight: '2px solid', borderBottomRightRadius: 8 },
  };
  return <div style={{ ...base, ...map[pos] }} />;
}

// A — refined centered (closest to original intent, elevated)
function StartA() {
  return (
    <SpaceScene seed={11} w={1280} h={800}>
      <Nebula x="22%" y="28%" w={620} h={460} color={BG.cyanDim} color2={BG.blue} opacity={0.35} blur={70} />
      <Nebula x="80%" y="22%" w={520} h={400} color={BG.teal} color2={BG.cyan} opacity={0.22} blur={80} rotate={30} />
      {/* horizon planet */}
      <Planet size={1500} x="50%" y="155%" base="#15405f" mid="#0a263c" dark="#03101d" atmo={BG.cyan} glow={BG.cyan} glowSize={0.12} lightX={42} lightY={20} z={1} />
      {/* small companion */}
      <Planet size={70} x="83%" y="64%" base="#2a5878" mid="#123246" dark="#06121f" atmo={BG.teal} glow={BG.teal} blur={0.5} opacity={0.9} z={1} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30 }}>
        {/* rocket in halo */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 220, height: 220, borderRadius: '50%', background: `radial-gradient(circle, ${hexA(BG.cyan, 0.22)}, transparent 68%)` }} />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 200, height: 200, borderRadius: '50%', border: `1px solid ${hexA(BG.cyan, 0.25)}` }} />
          <Rocket h={150} />
        </div>
        <MissionTitle size={62} />
        <PrimaryBtn size="lg" icon="rocket" style={{ marginTop: 10 }}>開始專注</PrimaryBtn>
        <div style={{ fontSize: 13, color: BG.textDim, letterSpacing: '0.18em', fontFamily: BG.font }}>按下出發，展開 25 分鐘的深空航行</div>
      </div>
      <Bracket pos="tl" /><Bracket pos="tr" /><Bracket pos="bl" /><Bracket pos="br" />
    </SpaceScene>
  );
}

// B — cinematic asymmetric, ringed planet + launch
function StartB() {
  return (
    <SpaceScene seed={23} w={1280} h={800} base={`radial-gradient(ellipse 100% 80% at 78% 40%, ${BG.void2} 0%, ${BG.void1} 50%, ${BG.void0} 100%)`}>
      <Nebula x="70%" y="42%" w={900} h={680} color={BG.blue} color2={BG.cyan} opacity={0.3} blur={90} />
      <Planet size={520} x="80%" y="44%" base="#1d5378" mid="#0c2f49" dark="#041320" atmo={BG.cyan} glow={BG.cyan} glowSize={0.35} ring ringColor={BG.steel} ringTilt={74} lightX={28} lightY={30} z={2} />
      <Planet size={120} x="30%" y="22%" base="#2b4f6e" mid="#11293c" dark="#05101b" atmo={BG.teal} glow={BG.teal} blur={1.2} opacity={0.7} z={1} />
      {/* launching rocket */}
      <div style={{ position: 'absolute', left: '52%', bottom: '-6%', zIndex: 4 }}>
        <Rocket h={290} />
      </div>
      {/* briefing panel */}
      <div style={{ position: 'absolute', left: 70, top: '50%', transform: 'translateY(-50%)', zIndex: 6, width: 420 }}>
        <Pill icon="target" color={BG.teal} style={{ marginBottom: 18 }}>任務簡報 · MISSION-25</Pill>
        <div style={{ fontFamily: BG.font, fontWeight: 800, fontSize: 72, lineHeight: 0.98, letterSpacing: '0.06em', color: BG.textHi, textShadow: `0 0 40px ${hexA(BG.cyan, 0.5)}` }}>宇宙<br />任務</div>
        <div style={{ marginTop: 18, fontSize: 16, color: BG.textMid, lineHeight: 1.7, fontFamily: BG.font, maxWidth: 360 }}>校準引擎、鎖定座標。每一次深度專注，都是一段穿越深空的航行。</div>
        <div style={{ display: 'flex', gap: 14, marginTop: 30, alignItems: 'center' }}>
          <PrimaryBtn size="lg" icon="rocket">啟動引擎</PrimaryBtn>
          <GhostBtn icon="globe">瀏覽星圖</GhostBtn>
        </div>
        <div style={{ display: 'flex', gap: 26, marginTop: 32 }}>
          {[['預計航時', '25:00'], ['目標星系', 'KEPLER-9'], ['燃料', '100%']].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontSize: 11, color: BG.textDim, letterSpacing: '0.16em', fontFamily: BG.font }}>{k}</div>
              <div style={{ fontFamily: BG.mono, fontSize: 19, color: BG.ice, marginTop: 4, fontWeight: 700 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </SpaceScene>
  );
}

// C — mission console (glass cockpit)
function StartC() {
  return (
    <SpaceScene seed={5} w={1280} h={800}>
      <Nebula x="50%" y="35%" w={760} h={520} color={BG.cyanDim} color2={BG.teal} opacity={0.28} blur={80} />
      <Planet size={240} x="14%" y="78%" base="#1a4866" mid="#0a2840" dark="#040f1c" atmo={BG.cyan} glow={BG.cyan} z={1} opacity={0.85} />
      <Planet size={90} x="88%" y="80%" base="#27506f" mid="#10293c" dark="#05101b" atmo={BG.teal} glow={BG.teal} z={1} opacity={0.8} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <GlassPanel pad={0} glow style={{ width: 520, overflow: 'hidden' }}>
          <div style={{ padding: '16px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${BG.glassBorder}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: BG.font, fontWeight: 700, letterSpacing: '0.2em', fontSize: 13, color: BG.textMid }}>
              <Ico name="rocket" size={16} color={BG.cyan} /> 發射控制台
            </div>
            <div style={{ display: 'flex', gap: 6 }}>{[0, 1, 2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: i === 0 ? BG.teal : hexA(BG.steel, 0.3), boxShadow: i === 0 ? `0 0 8px ${BG.teal}` : 'none' }} />)}</div>
          </div>
          <div style={{ padding: '34px 26px 30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* viewport with rocket */}
            <div style={{ position: 'relative', width: 200, height: 200, borderRadius: '50%', overflow: 'hidden', border: `2px solid ${hexA(BG.cyan, 0.3)}`, boxShadow: `inset 0 0 40px ${hexA('#000', 0.6)}, 0 0 30px ${hexA(BG.cyan, 0.2)}`, background: `radial-gradient(circle at 50% 40%, ${BG.void2}, ${BG.void0})` }}>
              <div style={{ position: 'absolute', inset: 0 }}><Starfield seed={3} w={200} h={200} layers={[{ n: 40, size: 1, op: 0.7 }, { n: 8, size: 2, op: 1, warm: true, glow: true }]} /></div>
              <div style={{ position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)' }}><Rocket h={150} /></div>
            </div>
            <div style={{ marginTop: 26, fontFamily: BG.font, fontWeight: 800, fontSize: 40, letterSpacing: '0.18em', color: BG.textHi, textShadow: `0 0 30px ${hexA(BG.cyan, 0.5)}`, paddingLeft: '0.18em' }}>宇宙任務</div>
            <div style={{ marginTop: 8, fontSize: 13, color: BG.textDim, letterSpacing: '0.22em', fontFamily: BG.font, paddingLeft: '0.22em', whiteSpace: 'nowrap' }}>深度專注 · 探索宇宙</div>
            {/* readout */}
            <div style={{ display: 'flex', gap: 0, marginTop: 28, width: '100%', border: `1px solid ${BG.glassBorder}`, borderRadius: 12, overflow: 'hidden' }}>
              {[['時長', '25 分'], ['模式', '深空'], ['獎勵', '+宇宙幣']].map(([k, v], i) => (
                <div key={k} style={{ flex: 1, padding: '12px 8px', textAlign: 'center', borderLeft: i ? `1px solid ${BG.glassBorder}` : 'none', background: hexA('#06101f', 0.4) }}>
                  <div style={{ fontSize: 10.5, color: BG.textDim, letterSpacing: '0.14em', fontFamily: BG.font }}>{k}</div>
                  <div style={{ fontSize: 15, color: BG.ice, marginTop: 4, fontFamily: BG.font, fontWeight: 700 }}>{v}</div>
                </div>
              ))}
            </div>
            <PrimaryBtn size="lg" icon="play" style={{ marginTop: 26, width: '100%', justifyContent: 'center' }}>開始專注</PrimaryBtn>
          </div>
        </GlassPanel>
      </div>
      <Bracket pos="tl" /><Bracket pos="tr" /><Bracket pos="bl" /><Bracket pos="br" />
    </SpaceScene>
  );
}

// D — minimal cinematic
function StartD() {
  return (
    <SpaceScene seed={42} w={1280} h={800} base={`radial-gradient(ellipse 90% 90% at 30% 20%, #0b1730 0%, ${BG.void1} 55%, ${BG.void0} 100%)`}>
      <Nebula x="35%" y="60%" w={700} h={520} color={BG.cyanDim} color2={BG.blue} opacity={0.22} blur={100} />
      <Planet size={760} x="78%" y="86%" base="#1b4c70" mid="#0a2a44" dark="#03111f" atmo={BG.cyan} glow={BG.cyan} glowSize={0.22} lightX={26} lightY={24} ring ringColor={BG.steel} ringTilt={78} ringWidth={0.22} z={2} />
      <div style={{ position: 'absolute', left: 80, top: 80, zIndex: 6, display: 'flex', alignItems: 'center', gap: 10 }}>
        <Ico name="rocket" size={20} color={BG.cyan} />
        <span style={{ fontFamily: BG.font, fontWeight: 700, letterSpacing: '0.3em', fontSize: 14, color: BG.textMid }}>FOCUSLAUNCH</span>
      </div>
      <div style={{ position: 'absolute', left: 80, top: '50%', transform: 'translateY(-50%)', zIndex: 6 }}>
        <div style={{ fontFamily: BG.font, fontWeight: 200, fontSize: 96, lineHeight: 1, letterSpacing: '0.04em', color: BG.textHi, textShadow: `0 0 50px ${hexA(BG.cyan, 0.4)}` }}>
          <span style={{ fontWeight: 800 }}>宇宙</span><span style={{ fontWeight: 200, color: BG.textMid }}>任務</span>
        </div>
        <div style={{ marginTop: 22, fontSize: 17, color: BG.textMid, letterSpacing: '0.1em', fontFamily: BG.font, maxWidth: 380, lineHeight: 1.7 }}>關掉雜訊。讓專注帶你滑入無垠深空。</div>
        <div style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 18 }}>
          <PrimaryBtn size="lg" icon="rocket">開始專注</PrimaryBtn>
          <div style={{ fontFamily: BG.mono, fontSize: 14, color: BG.textDim, letterSpacing: '0.1em' }}>25:00 · DEEP SPACE</div>
        </div>
      </div>
    </SpaceScene>
  );
}

Object.assign(window, { StartA, StartB, StartC, StartD, MissionTitle, Bracket });
