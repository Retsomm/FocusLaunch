// space.jsx — realistic CSS space background system (shared)
// Exports to window: SpaceScene, Planet, Nebula, Starfield, rngStars, BG
// All visuals are pure CSS (radial-gradient sphere shading, layered blurred
// nebulae for depth-of-field, procedurally placed stars). No SVG drawing.

const BG = {
  // cold tech blue-cyan palette
  void0: '#03060f',   // deepest space
  void1: '#060c1c',   // base
  void2: '#0a1430',   // upper
  cyan:  '#5fd4ff',
  cyanDim:'#2a7fb8',
  teal:  '#3fe0d0',
  ice:   '#bfeaff',
  blue:  '#4a78ff',
  steel: '#8fb4d9',
  glassBorder: 'rgba(150,210,255,0.16)',
  glassBorderHi:'rgba(160,220,255,0.32)',
  panelGlass: 'rgba(12,24,48,0.55)',
  textHi: '#eaf4ff',
  textMid:'#9fc0e0',
  textDim:'#5f7ba0',
  font: '"Exo 2", "Noto Sans TC", system-ui, sans-serif',
  mono: '"Orbitron", "Exo 2", monospace',
};

// ---- seeded PRNG so star fields are stable across renders ----
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Build a box-shadow string of N stars across w×h.
function rngStars(seed, n, w, h, opts = {}) {
  const r = mulberry32(seed);
  const { maxSize = 1.6, minSize = 0.6, color = '#ffffff', warm = false } = opts;
  const parts = [];
  for (let i = 0; i < n; i++) {
    const x = (r() * w).toFixed(0);
    const y = (r() * h).toFixed(0);
    const bright = r();
    let c = color;
    if (warm && r() > 0.78) {
      // a few warm/colored stars for realism
      const pick = r();
      c = pick > 0.6 ? '#ffd9a0' : pick > 0.3 ? '#bcd4ff' : '#ffb38a';
    }
    const op = (0.25 + bright * 0.75).toFixed(2);
    parts.push(`${x}px ${y}px 0 0 ${hexA(c, op)}`);
  }
  return parts.join(',');
}
function hexA(hex, a) {
  // accept #rgb/#rrggbb
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

// Procedural star layers. size controls dot diameter.
function Starfield({ seed = 7, w = 1280, h = 800, layers, style = {} }) {
  const def = layers || [
    { n: 140, size: 1, op: 0.7, blur: 0 },
    { n: 50, size: 1.8, op: 0.95, blur: 0, warm: true },
    { n: 14, size: 2.6, op: 1, blur: 0.4, warm: true, glow: true },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', ...style }}>
      {def.map((L, i) => (
        <div key={i} style={{
          position: 'absolute', top: 0, left: 0, width: L.size, height: L.size,
          borderRadius: '50%', background: '#fff',
          boxShadow: rngStars(seed + i * 31, L.n, w, h, { warm: L.warm }),
          opacity: L.op,
          filter: (L.glow ? `drop-shadow(0 0 ${L.size * 2}px ${hexA(BG.ice, 0.8)})` : 'none') + (L.blur ? ` blur(${L.blur}px)` : ''),
        }} />
      ))}
    </div>
  );
}

// 3D-shaded planet. lightAngle in degrees (where the star is).
function Planet({
  size = 200, x = '50%', y = '50%',
  base = '#1d4a6e', mid = '#0e2a44', dark = '#04101e',
  atmo = BG.cyan, glow = BG.cyan, glowSize = 0.5,
  ring = false, ringColor = BG.steel, ringTilt = 72, ringWidth = 0.28,
  lightX = 32, lightY = 28, blur = 0, opacity = 1, z = 1, texture = true,
  style = {},
}) {
  const s = size;
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: s, height: s,
      transform: 'translate(-50%,-50%)', filter: blur ? `blur(${blur}px)` : 'none',
      opacity, zIndex: z, ...style,
    }}>
      {/* outer glow / atmosphere bloom */}
      <div style={{
        position: 'absolute', inset: -s * glowSize, borderRadius: '50%',
        background: `radial-gradient(circle, ${hexA(glow, 0.28)} 0%, ${hexA(glow, 0.08)} 35%, transparent 68%)`,
      }} />
      {/* ring behind */}
      {ring && (
        <div style={{
          position: 'absolute', left: '50%', top: '50%', width: s * 2, height: s * 2 * ringWidth,
          transform: `translate(-50%,-50%) rotateX(${ringTilt}deg)`,
          borderRadius: '50%',
          background: `radial-gradient(ellipse at center, transparent 38%, ${hexA(ringColor, 0.5)} 42%, ${hexA(ringColor, 0.15)} 50%, transparent 52%, transparent 58%, ${hexA(ringColor, 0.35)} 62%, transparent 72%)`,
          clipPath: 'polygon(0 50%,100% 50%,100% 100%,0 100%)',
        }} />
      )}
      {/* planet body */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: '50%',
        background: `radial-gradient(circle at ${lightX}% ${lightY}%, ${base} 0%, ${mid} 42%, ${dark} 78%, #02060d 100%)`,
        boxShadow: `inset ${-s * 0.06}px ${-s * 0.08}px ${s * 0.3}px rgba(0,0,0,0.85), inset ${s * 0.04}px ${s * 0.05}px ${s * 0.14}px ${hexA(atmo, 0.35)}`,
        overflow: 'hidden',
      }}>
        {/* surface bands / texture */}
        {texture && (
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%', mixBlendMode: 'overlay', opacity: 0.5,
            background: `radial-gradient(ellipse 60% 18% at 40% 30%, ${hexA('#ffffff', 0.4)}, transparent 60%),
                         radial-gradient(ellipse 70% 22% at 55% 62%, ${hexA('#000000', 0.5)}, transparent 70%),
                         radial-gradient(ellipse 40% 12% at 30% 78%, ${hexA('#ffffff', 0.25)}, transparent 65%)`,
          }} />
        )}
        {/* atmosphere rim on lit edge */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          boxShadow: `inset ${s * 0.03}px ${s * 0.03}px ${s * 0.06}px ${hexA(atmo, 0.55)}`,
        }} />
      </div>
      {/* ring front half */}
      {ring && (
        <div style={{
          position: 'absolute', left: '50%', top: '50%', width: s * 2, height: s * 2 * ringWidth,
          transform: `translate(-50%,-50%) rotateX(${ringTilt}deg)`,
          borderRadius: '50%',
          background: `radial-gradient(ellipse at center, transparent 38%, ${hexA(ringColor, 0.5)} 42%, ${hexA(ringColor, 0.15)} 50%, transparent 52%, transparent 58%, ${hexA(ringColor, 0.35)} 62%, transparent 72%)`,
          clipPath: 'polygon(0 0,100% 0,100% 50%,0 50%)',
        }} />
      )}
    </div>
  );
}

// Soft blurred nebula cloud (depth-of-field background element)
function Nebula({ x = '50%', y = '50%', w = 600, h = 400, color = BG.cyanDim, color2 = BG.blue, opacity = 0.4, blur = 60, rotate = 0, z = 0 }) {
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w, height: h,
      transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
      filter: `blur(${blur}px)`, opacity, zIndex: z, pointerEvents: 'none',
      background: `radial-gradient(ellipse 60% 50% at 40% 45%, ${hexA(color, 0.9)}, transparent 70%),
                   radial-gradient(ellipse 50% 40% at 65% 60%, ${hexA(color2, 0.7)}, transparent 65%),
                   radial-gradient(ellipse 40% 60% at 30% 65%, ${hexA(color, 0.5)}, transparent 70%)`,
    }} />
  );
}

// Composite scene wrapper with vignette + atmospheric base gradient.
function SpaceScene({ children, seed = 7, w = 1280, h = 800, vignette = true, base, style = {} }) {
  return (
    <div style={{
      position: 'relative', width: '100%', height: '100%', overflow: 'hidden',
      background: base || `radial-gradient(ellipse 120% 90% at 50% -10%, ${BG.void2} 0%, ${BG.void1} 45%, ${BG.void0} 100%)`,
      ...style,
    }}>
      <Starfield seed={seed} w={w} h={h} />
      {children}
      {vignette && (
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(ellipse 90% 80% at 50% 45%, transparent 50%, ${hexA('#000', 0.55)} 100%)`,
        }} />
      )}
      {/* subtle film grain via repeating gradient — adds realism */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.04, mixBlendMode: 'overlay',
        backgroundImage: 'repeating-conic-gradient(#fff 0% 0.0008%, #000 0.0008% 0.0016%)',
        backgroundSize: '3px 3px',
      }} />
    </div>
  );
}

Object.assign(window, { SpaceScene, Planet, Nebula, Starfield, rngStars, hexA, BG });
