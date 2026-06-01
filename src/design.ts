// Design tokens for FocusLaunch — cold tech blue-cyan sci-fi palette
export const TC = {
  void0: '#03060f',
  void1: '#060c1c',
  void2: '#0a1430',
  cyan: '#5fd4ff',
  cyanDim: '#2a7fb8',
  teal: '#3fe0d0',
  ice: '#bfeaff',
  blue: '#4a78ff',
  steel: '#8fb4d9',
  gold: '#ffd27a',
  textHi: '#eaf4ff',
  textMid: '#9fc0e0',
  textDim: '#5f7ba0',
  glassBorder: 'rgba(150,210,255,0.16)',
  glassBorderHi: 'rgba(160,220,255,0.32)',
  font: '"Exo 2", "Noto Sans TC", system-ui, sans-serif',
  mono: '"Orbitron", "Exo 2", monospace',
}

export function hexA(hex: string, a: number): string {
  let h = hex.replace('#', '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return `rgba(${r},${g},${b},${a})`
}
