import * as Phaser from 'phaser'

export interface RocketSkin {
  name: string
  cost: number
  body: number
  accent: number
  detail: number
  flameOuter: number
  flameInner: number
  glow: number
}

export const ROCKET_SKINS: RocketSkin[] = [
  {
    name: '白色火箭',
    cost: 0,
    body: 0xf2f2f2,
    accent: 0xcccccc,
    detail: 0x444444,
    flameOuter: 0xff6600,
    flameInner: 0xffee44,
    glow: 0xff8800,
  },
  {
    name: '銀翼火箭',
    cost: 80,
    body: 0xb8c8d8,
    accent: 0x4488ff,
    detail: 0x224466,
    flameOuter: 0x4488ff,
    flameInner: 0xaaddff,
    glow: 0x2266cc,
  },
  {
    name: '金色烈焰',
    cost: 200,
    body: 0xffd700,
    accent: 0xff8800,
    detail: 0x884400,
    flameOuter: 0xff3300,
    flameInner: 0xffaa00,
    glow: 0xff6600,
  },
  {
    name: '星雲戰機',
    cost: 500,
    body: 0x9955dd,
    accent: 0x44ccff,
    detail: 0x220044,
    flameOuter: 0xcc44ff,
    flameInner: 0xffaaff,
    glow: 0xaa00ff,
  },
  {
    name: '量子飛船',
    cost: 1200,
    body: 0x00ffcc,
    accent: 0xff00aa,
    detail: 0x003322,
    flameOuter: 0x00ffff,
    flameInner: 0xffffff,
    glow: 0x00ffaa,
  },
]

// Draw a SpaceX Falcon-9-style rocket.
// (cx, cy) = center-bottom of the rocket body (above the nozzle).
export function drawRocket(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  cy: number,
  level: number,
  showFlame: boolean,
  time: number
): void {
  g.clear()

  const skin = ROCKET_SKINS[Math.min(level, ROCKET_SKINS.length - 1)]

  // --- Flame / exhaust ---
  if (showFlame) {
    const t = time * 0.012
    const flicker = Math.sin(t) * 0.5 + 0.5
    const flameLen = 28 + flicker * 14

    // Outer flame
    g.fillStyle(skin.flameOuter, 0.55 + flicker * 0.25)
    g.fillTriangle(cx - 9, cy + 2, cx + 9, cy + 2, cx, cy + flameLen)

    // Mid flame
    g.fillStyle(skin.flameInner, 0.85)
    g.fillTriangle(cx - 5, cy + 2, cx + 5, cy + 2, cx, cy + flameLen * 0.7)

    // Core
    g.fillStyle(0xffffff, 0.9)
    g.fillTriangle(cx - 2, cy + 2, cx + 2, cy + 2, cx, cy + flameLen * 0.35)

    // Glow ring at nozzle
    g.fillStyle(skin.glow, 0.2 + flicker * 0.15)
    g.fillCircle(cx, cy + 4, 16)
  }

  // --- Engine section ---
  g.fillStyle(skin.detail, 1)
  g.fillRect(cx - 11, cy - 8, 22, 10)

  // Nozzle bells
  g.fillStyle(0x666666, 1)
  g.fillTriangle(cx - 8, cy - 8, cx - 3, cy - 8, cx - 5, cy + 2)
  g.fillTriangle(cx + 3, cy - 8, cx + 8, cy - 8, cx + 5, cy + 2)

  // --- Main body cylinder ---
  g.fillStyle(skin.body, 1)
  g.fillRect(cx - 11, cy - 72, 22, 65)

  // Accent stripe
  g.fillStyle(skin.accent, 0.7)
  g.fillRect(cx - 11, cy - 38, 22, 5)

  // SpaceX-style logo band (dark rectangle)
  g.fillStyle(skin.detail, 0.8)
  g.fillRect(cx - 6, cy - 55, 12, 7)

  // Rivet line detail
  g.fillStyle(skin.accent, 0.4)
  for (let i = 0; i < 4; i++) {
    g.fillCircle(cx - 9, cy - 20 - i * 10, 1.5)
    g.fillCircle(cx + 9, cy - 20 - i * 10, 1.5)
  }

  // --- Nose cone ---
  g.fillStyle(skin.body, 1)
  g.fillTriangle(cx - 11, cy - 72, cx + 11, cy - 72, cx, cy - 96)

  // Nose cap
  g.fillStyle(skin.accent, 0.9)
  g.fillCircle(cx, cy - 93, 4)

  // --- Grid fins (near top of body) ---
  g.fillStyle(skin.detail, 1)
  // Left fin - outer panel
  g.fillRect(cx - 18, cy - 62, 7, 18)
  // Left fin - grid bars
  g.fillStyle(skin.body, 0.6)
  for (let i = 0; i < 3; i++) {
    g.fillRect(cx - 18, cy - 62 + i * 6, 7, 2)
  }
  // Right fin
  g.fillStyle(skin.detail, 1)
  g.fillRect(cx + 11, cy - 62, 7, 18)
  g.fillStyle(skin.body, 0.6)
  for (let i = 0; i < 3; i++) {
    g.fillRect(cx + 11, cy - 62 + i * 6, 7, 2)
  }

  // --- Landing legs ---
  g.fillStyle(skin.detail, 1)
  // Left leg
  g.fillTriangle(cx - 11, cy - 14, cx - 22, cy + 2, cx - 11, cy - 2)
  // Right leg
  g.fillTriangle(cx + 11, cy - 14, cx + 22, cy + 2, cx + 11, cy - 2)
  // Foot pads
  g.fillStyle(skin.accent, 0.8)
  g.fillRect(cx - 25, cy, 8, 3)
  g.fillRect(cx + 17, cy, 8, 3)
}
