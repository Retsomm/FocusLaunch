// ui.jsx — shared UI primitives for FocusLaunch redesign
// Exports: GlassPanel, GhostBtn, PrimaryBtn, Seg, Pill, Rocket, TimerRing, Ico
// Depends on window.BG / hexA from space.jsx

const { useState: _us } = React;

// ---------- minimal geometric line icons (no emoji) ----------
function Ico({ name, size = 16, color = 'currentColor', stroke = 1.7 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    rocket: <><path d="M12 3c3 1.5 4.5 4.5 4.5 8 0 2-1 4-2 5.5h-5C8.5 15 7.5 13 7.5 11 7.5 7.5 9 4.5 12 3Z" /><circle cx="12" cy="9.5" r="1.8" /><path d="M9.5 16.5 7 19m7.5-2.5L17 19M10.5 19.5l1.5 2 1.5-2" /></>,
    list: <><path d="M8 6h12M8 12h12M8 18h12" /><circle cx="4" cy="6" r="0.6" /><circle cx="4" cy="12" r="0.6" /><circle cx="4" cy="18" r="0.6" /></>,
    cart: <><path d="M4 5h2l1.5 10h10l1.5-7H7" /><circle cx="9" cy="19" r="1.2" /><circle cx="17" cy="19" r="1.2" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
    coin: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="5" /></>,
    globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.4 2.5 14.6 0 17M12 3.5c-2.5 2.4-2.5 14.6 0 17" /></>,
    play: <><path d="M8 5.5 18 12 8 18.5Z" fill={color} stroke="none" /></>,
    reset: <><path d="M5 12a7 7 0 1 0 2-5" /><path d="M6.5 3.5 7 7l-3.5.4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    check: <><path d="M5 12.5 10 17 19 6.5" /></>,
    star: <><path d="M12 4l2.3 5 5.4.5-4.1 3.6 1.3 5.3L12 20.7 7.1 23.9l1.3-5.3-4.1-3.6 5.4-.5Z" transform="scale(0.86) translate(2 -1)" /></>,
    bolt: <><path d="M13 3 5 13h6l-1 8 8-11h-6Z" /></>,
    target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="0.8" fill={color} /></>,
    chevron: <><path d="M9 6l6 6-6 6" /></>,
    gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>,
  };
  return <svg {...p} style={{ display: 'block', flex: 'none' }}>{paths[name] || null}</svg>;
}

// ---------- glass panel ----------
function GlassPanel({ children, style = {}, pad = 18, hi = false, glow = false }) {
  return (
    <div style={{
      position: 'relative', borderRadius: 18, padding: pad,
      background: `linear-gradient(155deg, ${hexA('#16294d', 0.62)}, ${hexA('#081428', 0.66)})`,
      border: `1px solid ${hi ? BG.glassBorderHi : BG.glassBorder}`,
      boxShadow: `0 20px 50px ${hexA('#000', 0.45)}, inset 0 1px 0 ${hexA('#fff', 0.08)}` + (glow ? `, 0 0 40px ${hexA(BG.cyan, 0.12)}` : ''),
      backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
      color: BG.textHi, ...style,
    }}>
      {/* top sheen */}
      <div style={{ position: 'absolute', top: 0, left: 16, right: 16, height: 1, background: `linear-gradient(90deg, transparent, ${hexA(BG.cyan, 0.4)}, transparent)` }} />
      {children}
    </div>
  );
}

function PrimaryBtn({ children, style = {}, size = 'md', icon }) {
  const sz = size === 'lg' ? { padding: '15px 30px', fontSize: 17 } : size === 'sm' ? { padding: '8px 14px', fontSize: 13 } : { padding: '12px 22px', fontSize: 15 };
  return (
    <button style={{
      display: 'inline-flex', alignItems: 'center', gap: 9, ...sz,
      borderRadius: 12, border: `1px solid ${hexA(BG.cyan, 0.55)}`, cursor: 'pointer',
      background: `linear-gradient(180deg, ${hexA(BG.cyan, 0.95)}, ${hexA('#1f8fd6', 0.95)})`,
      color: '#03101e', fontWeight: 700, fontFamily: BG.font, letterSpacing: '0.02em',
      boxShadow: `0 8px 24px ${hexA(BG.cyan, 0.4)}, inset 0 1px 0 ${hexA('#fff', 0.5)}`,
      textShadow: `0 1px 0 ${hexA('#fff', 0.25)}`, ...style,
    }}>
      {icon && <Ico name={icon} size={size === 'lg' ? 19 : 16} color="#03101e" stroke={2} />}
      {children}
    </button>
  );
}

function GhostBtn({ children, style = {}, size = 'md', icon, active = false }) {
  const sz = size === 'sm' ? { padding: '7px 12px', fontSize: 12.5 } : { padding: '10px 16px', fontSize: 14 };
  return (
    <button style={{
      display: 'inline-flex', alignItems: 'center', gap: 7, ...sz,
      borderRadius: 11, cursor: 'pointer', fontFamily: BG.font, fontWeight: 600, letterSpacing: '0.02em',
      border: `1px solid ${active ? hexA(BG.cyan, 0.5) : BG.glassBorder}`,
      background: active ? hexA(BG.cyan, 0.16) : hexA('#0d1d38', 0.5),
      color: active ? BG.ice : BG.textMid,
      boxShadow: active ? `0 0 18px ${hexA(BG.cyan, 0.22)}, inset 0 1px 0 ${hexA('#fff', 0.08)}` : `inset 0 1px 0 ${hexA('#fff', 0.05)}`,
      ...style,
    }}>
      {icon && <Ico name={icon} size={size === 'sm' ? 14 : 16} color={active ? BG.ice : BG.textMid} />}
      {children}
    </button>
  );
}

function Pill({ children, color = BG.cyan, icon, style = {} }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 999,
      background: hexA(color, 0.14), border: `1px solid ${hexA(color, 0.32)}`,
      color: color, fontSize: 12.5, fontWeight: 700, fontFamily: BG.font, letterSpacing: '0.03em', ...style,
    }}>
      {icon && <Ico name={icon} size={13} color={color} />}
      {children}
    </span>
  );
}

// segmented control
function Seg({ options, value, style = {} }) {
  return (
    <div style={{
      display: 'inline-flex', gap: 3, padding: 3, borderRadius: 12,
      background: hexA('#06101f', 0.7), border: `1px solid ${BG.glassBorder}`, ...style,
    }}>
      {options.map((o) => {
        const active = o === value;
        return (
          <span key={o} style={{
            padding: '7px 14px', borderRadius: 9, fontSize: 13, fontWeight: 700, fontFamily: BG.font,
            cursor: 'pointer', letterSpacing: '0.02em', whiteSpace: 'nowrap', textAlign: 'center', flex: 1,
            background: active ? `linear-gradient(180deg, ${hexA(BG.cyan, 0.9)}, ${hexA('#1f8fd6', 0.9)})` : 'transparent',
            color: active ? '#04121f' : BG.textMid,
            boxShadow: active ? `0 4px 14px ${hexA(BG.cyan, 0.35)}` : 'none',
          }}>{o}</span>
        );
      })}
    </div>
  );
}

// SVG progress ring (circles allowed)
function TimerRing({ size = 180, value = '25:00', label = '準備起飛', pct = 0.0, stroke = 9, color = BG.cyan }) {
  const r = (size - stroke) / 2 - 4;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', display: 'block' }}>
        <defs>
          <linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={BG.teal} /><stop offset="1" stopColor={BG.cyan} />
          </linearGradient>
          <filter id="ringglow"><feGaussianBlur stdDeviation="3" /></filter>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={hexA('#fff', 0.07)} strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke="url(#ringg)" strokeWidth={stroke} fill="none"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} filter="url(#ringglow)" opacity="0.9" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke="url(#ringg)" strokeWidth={stroke} fill="none"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: BG.mono, fontWeight: 700, fontSize: size * 0.21, color: BG.textHi, letterSpacing: '0.02em', textShadow: `0 0 20px ${hexA(BG.cyan, 0.5)}` }}>{value}</div>
        <div style={{ fontSize: size * 0.062, color: BG.textDim, marginTop: 4, letterSpacing: '0.18em', fontFamily: BG.font }}>{label}</div>
      </div>
    </div>
  );
}

// ---------- metallic CSS rocket (key brand element) ----------
function Rocket({ h = 220, flame = true, style = {} }) {
  const w = h * 0.36;
  return (
    <div style={{ position: 'relative', width: w, height: h, ...style }}>
      {/* nose cone */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: w * 0.5, height: h * 0.22,
        background: `linear-gradient(100deg, #cfe6f7 0%, #f4fbff 35%, #9fbdd6 60%, #5d7790 100%)`,
        clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
        filter: `drop-shadow(0 0 8px ${hexA(BG.cyan, 0.35)})`,
      }} />
      {/* body */}
      <div style={{
        position: 'absolute', top: h * 0.19, left: '50%', transform: 'translateX(-50%)',
        width: w * 0.5, height: h * 0.62, borderRadius: `${w * 0.12}px ${w * 0.12}px ${w * 0.18}px ${w * 0.18}px`,
        background: `linear-gradient(90deg, #4a627a 0%, #aac6dc 22%, #f6fcff 46%, #cfe2f0 62%, #7d97ad 84%, #43586d 100%)`,
        boxShadow: `inset 0 0 ${w * 0.2}px ${hexA('#000', 0.25)}, 0 0 16px ${hexA(BG.cyan, 0.25)}`,
      }}>
        {/* window */}
        <div style={{
          position: 'absolute', top: '16%', left: '50%', transform: 'translateX(-50%)',
          width: w * 0.26, height: w * 0.26, borderRadius: '50%',
          background: `radial-gradient(circle at 35% 30%, ${BG.ice}, ${BG.cyan} 40%, #0c3a5c 85%)`,
          boxShadow: `inset 0 0 6px ${hexA('#000', 0.6)}, 0 0 10px ${hexA(BG.cyan, 0.6)}`,
          border: `2px solid ${hexA('#dfeefb', 0.7)}`,
        }} />
        {/* seam lines */}
        <div style={{ position: 'absolute', top: '52%', left: 0, right: 0, height: 2, background: hexA('#000', 0.18) }} />
        <div style={{ position: 'absolute', top: '70%', left: 0, right: 0, height: 1, background: hexA('#000', 0.12) }} />
      </div>
      {/* fins */}
      <div style={{
        position: 'absolute', bottom: h * 0.06, left: '50%', transform: 'translateX(-160%)',
        width: w * 0.26, height: h * 0.2,
        background: `linear-gradient(90deg, #2f4356, #6f8aa0)`,
        clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
      }} />
      <div style={{
        position: 'absolute', bottom: h * 0.06, left: '50%', transform: 'translateX(60%)',
        width: w * 0.26, height: h * 0.2,
        background: `linear-gradient(90deg, #6f8aa0, #2f4356)`,
        clipPath: 'polygon(0 0, 100% 100%, 0 100%)',
      }} />
      {/* nozzle */}
      <div style={{
        position: 'absolute', bottom: h * 0.02, left: '50%', transform: 'translateX(-50%)',
        width: w * 0.34, height: h * 0.07, borderRadius: '4px 4px 8px 8px',
        background: `linear-gradient(90deg, #2a3a49, #8298ab 50%, #2a3a49)`,
      }} />
      {/* flame */}
      {flame && (
        <div style={{
          position: 'absolute', bottom: -h * 0.16, left: '50%', transform: 'translateX(-50%)',
          width: w * 0.4, height: h * 0.22, borderRadius: '50% 50% 50% 50% / 30% 30% 70% 70%',
          background: `radial-gradient(ellipse at 50% 20%, #ffffff 0%, ${BG.ice} 18%, ${BG.cyan} 45%, ${BG.blue} 70%, transparent 90%)`,
          filter: 'blur(2px)', opacity: 0.92,
        }} />
      )}
    </div>
  );
}

Object.assign(window, { Ico, GlassPanel, PrimaryBtn, GhostBtn, Pill, Seg, TimerRing, Rocket });
