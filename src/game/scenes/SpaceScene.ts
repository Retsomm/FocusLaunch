import * as Phaser from 'phaser'
import { drawRocket } from '../objects/Rocket'
import { SpaceEventManager } from '../objects/SpaceEventManager'
import { useTimerStore } from '../../stores/timerStore'

// Stellar classification colors
const STAR_COLORS: Record<string, number> = {
  blue:   0xaabbff,  // O/B type - hot blue-white
  white:  0xffffff,  // A type - pure white
  yellow: 0xfff5cc,  // F/G type - sun-like yellow-white
  orange: 0xffcc88,  // K type - orange
  red:    0xff9966,  // M type - red-orange cool dwarf
}

type StarColorKey = keyof typeof STAR_COLORS

function pickStarColor(): StarColorKey {
  const r = Math.random()
  if (r < 0.10) return 'blue'
  if (r < 0.52) return 'white'
  if (r < 0.70) return 'yellow'
  if (r < 0.84) return 'orange'
  return 'red'
}

interface Star {
  x: number
  y: number
  r: number
  speed: number
  alpha: number
  twinklePhase: number
  twinkleSpeed: number
  colorKey: StarColorKey
  glow: boolean
}

function makeStars(width: number, height: number): Star[] {
  const stars: Star[] = []

  // Deep background layer - nearly static, barely visible
  for (let i = 0; i < 100; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 0.5 + 0.3,
      speed: 0.6 + Math.random() * 1.8,
      alpha: 0.20 + Math.random() * 0.25,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.2 + Math.random() * 0.6,
      colorKey: pickStarColor(),
      glow: false,
    })
  }

  // Far layer - small, slow
  for (let i = 0; i < 65; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 0.8 + 0.5,
      speed: 4 + Math.random() * 7,
      alpha: 0.40 + Math.random() * 0.35,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.5 + Math.random() * 1.2,
      colorKey: pickStarColor(),
      glow: false,
    })
  }

  // Mid layer - medium speed
  for (let i = 0; i < 40; i++) {
    const r = Math.random() * 1.3 + 0.9
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r,
      speed: 13 + Math.random() * 11,
      alpha: 0.65 + Math.random() * 0.28,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 1.0 + Math.random() * 2.0,
      colorKey: pickStarColor(),
      glow: r > 1.5,
    })
  }

  // Near layer - bright, fast, prominent glow
  for (let i = 0; i < 18; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.0 + 1.6,
      speed: 28 + Math.random() * 20,
      alpha: 0.88 + Math.random() * 0.12,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 2.0 + Math.random() * 3.0,
      colorKey: pickStarColor(),
      glow: true,
    })
  }

  return stars
}

export class SpaceScene extends Phaser.Scene {
  private bgGraphics!: Phaser.GameObjects.Graphics
  private starGraphics!: Phaser.GameObjects.Graphics
  private rocketGraphics!: Phaser.GameObjects.Graphics
  private nebulaGraphics!: Phaser.GameObjects.Graphics

  private stars: Star[] = []
  private floatTime = 0
  private lastAppearance = -1
  private lastRunning = false
  private eventManager!: SpaceEventManager

  private shootStars: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number }[] = []
  private shootTimer = 0

  constructor() {
    super({ key: 'SpaceScene' })
  }

  create() {
    const { width, height } = this.scale

    this.bgGraphics = this.add.graphics().setDepth(0)
    this.drawSpaceBackground(width, height)

    this.nebulaGraphics = this.add.graphics().setDepth(1)
    this.drawNebula(width, height)

    this.stars = makeStars(width, height)
    this.starGraphics = this.add.graphics().setDepth(2)

    this.rocketGraphics = this.add.graphics().setDepth(10)
    this.eventManager = new SpaceEventManager(this)
  }

  private drawSpaceBackground(width: number, height: number) {
    const g = this.bgGraphics
    g.clear()

    // Deep space gradient: near-black blue-black at top → very dark purple-black at bottom
    const steps = 40
    const topColor = Phaser.Display.Color.ValueToColor(0x00000a)
    const botColor = Phaser.Display.Color.ValueToColor(0x070510)
    for (let i = 0; i < steps; i++) {
      const t = i / steps
      const r = Math.round(Phaser.Math.Linear(topColor.red,   botColor.red,   t))
      const gv= Math.round(Phaser.Math.Linear(topColor.green, botColor.green, t))
      const b = Math.round(Phaser.Math.Linear(topColor.blue,  botColor.blue,  t))
      g.fillStyle(Phaser.Display.Color.GetColor(r, gv, b), 1)
      g.fillRect(0, (height / steps) * i, width, height / steps + 1)
    }
  }

  private drawNebula(width: number, height: number) {
    const g = this.nebulaGraphics
    g.clear()

    // ---- Milky Way band (very faint diagonal smear) ----
    g.fillStyle(0x8899cc, 0.025)
    g.fillRect(0, 0, width, height * 0.65)
    g.fillStyle(0x667799, 0.020)
    g.fillEllipse(width * 0.5, height * 0.3, width * 1.4, height * 0.55)
    g.fillStyle(0xaabbdd, 0.012)
    g.fillEllipse(width * 0.4, height * 0.25, width * 1.0, height * 0.35)

    // ---- Nebula regions ----
    type NebulaRegion = { col: number; layers: { rx: number; ry: number; w: number; h: number; a: number }[] }
    const regions: NebulaRegion[] = [
      // Upper-left — blue nebula
      {
        col: 0x1133dd,
        layers: [
          { rx: 0.06, ry: 0.16, w: 260, h: 130, a: 0.07 },
          { rx: 0.10, ry: 0.22, w: 180, h: 90,  a: 0.09 },
          { rx: 0.04, ry: 0.10, w: 110, h: 65,  a: 0.05 },
          { rx: 0.13, ry: 0.14, w: 80,  h: 50,  a: 0.06 },
        ],
      },
      // Upper-right — rose/magenta nebula
      {
        col: 0xcc1155,
        layers: [
          { rx: 0.86, ry: 0.17, w: 230, h: 110, a: 0.06 },
          { rx: 0.82, ry: 0.09, w: 160, h: 80,  a: 0.08 },
          { rx: 0.91, ry: 0.24, w: 130, h: 70,  a: 0.05 },
        ],
      },
      // Centre — teal/cyan wisp
      {
        col: 0x0055aa,
        layers: [
          { rx: 0.48, ry: 0.56, w: 210, h: 80,  a: 0.05 },
          { rx: 0.52, ry: 0.61, w: 150, h: 55,  a: 0.07 },
          { rx: 0.44, ry: 0.50, w: 100, h: 45,  a: 0.04 },
        ],
      },
      // Lower-right corner — emerald nebula (behind planet)
      {
        col: 0x007744,
        layers: [
          { rx: 0.90, ry: 0.80, w: 190, h: 95,  a: 0.06 },
          { rx: 0.84, ry: 0.86, w: 130, h: 65,  a: 0.08 },
        ],
      },
    ]

    for (const region of regions) {
      for (const l of region.layers) {
        g.fillStyle(region.col, l.a)
        g.fillEllipse(l.rx * width, l.ry * height, l.w, l.h)
      }
      // Faint white hot-core at the brightest patch
      const core = region.layers[1] ?? region.layers[0]
      g.fillStyle(0xffffff, core.a * 0.35)
      g.fillEllipse(core.rx * width, core.ry * height, core.w * 0.25, core.h * 0.25)
    }

    // ---- Background decorative gas giant (lower-right, partially off-screen) ----
    this.drawBackgroundPlanet(g, width * 0.91, height * 0.88, 78)
  }

  private drawBackgroundPlanet(g: Phaser.GameObjects.Graphics, cx: number, cy: number, radius: number) {
    // Ring system — back half
    g.fillStyle(0x8899bb, 0.12)
    g.fillEllipse(cx, cy, radius * 3.4, radius * 0.75)
    g.fillStyle(0xaabbcc, 0.07)
    g.fillEllipse(cx, cy, radius * 2.8, radius * 0.55)

    // Atmospheric glow halo
    g.fillStyle(0x3355cc, 0.08)
    g.fillCircle(cx, cy, radius + 14)
    g.fillStyle(0x2244aa, 0.10)
    g.fillCircle(cx, cy, radius + 7)

    // Planet body
    g.fillStyle(0x1a3080, 1)
    g.fillCircle(cx, cy, radius)

    // Atmosphere bands (gas giant stripes)
    g.fillStyle(0x2244cc, 0.55)
    g.fillEllipse(cx, cy - radius * 0.32, radius * 1.85, radius * 0.26)
    g.fillStyle(0x1133aa, 0.45)
    g.fillEllipse(cx, cy + radius * 0.12, radius * 1.85, radius * 0.22)
    g.fillStyle(0x3355dd, 0.35)
    g.fillEllipse(cx, cy + radius * 0.48, radius * 1.75, radius * 0.20)
    g.fillStyle(0x4466ee, 0.30)
    g.fillEllipse(cx, cy - radius * 0.58, radius * 1.60, radius * 0.16)
    g.fillStyle(0x112288, 0.50)
    g.fillEllipse(cx, cy + radius * 0.72, radius * 1.50, radius * 0.18)

    // Storm spot — like Jupiter's red spot
    g.fillStyle(0x8833cc, 0.55)
    g.fillEllipse(cx - radius * 0.22, cy + radius * 0.18, radius * 0.42, radius * 0.26)
    g.fillStyle(0xaa44dd, 0.35)
    g.fillEllipse(cx - radius * 0.22, cy + radius * 0.18, radius * 0.24, radius * 0.14)

    // Specular highlight
    g.fillStyle(0xffffff, 0.10)
    g.fillEllipse(cx - radius * 0.38, cy - radius * 0.40, radius * 0.55, radius * 0.38)

    // Ring (front arc)
    g.lineStyle(3, 0x8899bb, 0.30)
    g.beginPath()
    g.arc(cx, cy, radius * 1.70, 0.18, Math.PI - 0.18)
    g.strokePath()
    g.lineStyle(1.5, 0xaabbcc, 0.18)
    g.beginPath()
    g.arc(cx, cy, radius * 1.45, 0.22, Math.PI - 0.22)
    g.strokePath()
  }

  update(time: number, delta: number) {
    const { isRunning, appearanceLevel } = useTimerStore.getState()
    const { width, height } = this.scale

    this.updateStars(delta, time, width, height)

    this.floatTime += delta * 0.001
    const floatY = Math.sin(this.floatTime * 1.4) * 5
    const tiltX  = Math.cos(this.floatTime * 0.9) * 1.5

    // Use hardcoded game world dimensions (set in PhaserGame config: 800×600)
    // this.scale.height / cameras.main.height both return CSS display size in Phaser 4 FIT mode
    const GAME_W = 800
    const GAME_H = 600
    const rocketCx = GAME_W * 0.5 + tiltX
    const rocketCy = GAME_H * 0.82 + floatY  // 82% down → cy=492, flame ends at ~534, 66px from bottom

    if (appearanceLevel !== this.lastAppearance || isRunning !== this.lastRunning) {
      this.lastAppearance = appearanceLevel
      this.lastRunning = isRunning
    }
    drawRocket(this.rocketGraphics, rocketCx, rocketCy, appearanceLevel, isRunning, time)

    this.updateShootingStars(delta, time, width, height)

    if (isRunning) {
      this.eventManager.update(delta, time)
    }
  }

  private updateStars(delta: number, time: number, width: number, _height: number) {
    const dt = delta / 1000
    const g = this.starGraphics
    g.clear()

    for (const s of this.stars) {
      s.x -= s.speed * dt
      if (s.x < -4) s.x += width + 8

      const tw = Math.sin(time * 0.001 * s.twinkleSpeed + s.twinklePhase) * 0.25
      const a  = Math.max(0.08, Math.min(1, s.alpha + tw))
      const col = STAR_COLORS[s.colorKey]

      // Layered glow for brighter/larger stars (simulates Airy disk)
      if (s.glow && a > 0.35) {
        g.fillStyle(col, a * 0.04)
        g.fillCircle(s.x, s.y, s.r * 6.0)
        g.fillStyle(col, a * 0.09)
        g.fillCircle(s.x, s.y, s.r * 4.0)
        g.fillStyle(col, a * 0.18)
        g.fillCircle(s.x, s.y, s.r * 2.6)
      } else if (s.r > 1.0 && a > 0.5) {
        // Modest glow for mid-layer stars
        g.fillStyle(col, a * 0.10)
        g.fillCircle(s.x, s.y, s.r * 2.5)
      }

      // Star body
      g.fillStyle(col, a)
      g.fillCircle(s.x, s.y, s.r)

      // Hot white core for stars larger than 1.2px
      if (s.r > 1.2) {
        g.fillStyle(0xffffff, a * 0.65)
        g.fillCircle(s.x, s.y, s.r * 0.45)
      }
    }
  }

  private updateShootingStars(delta: number, _time: number, width: number, height: number) {
    const dt = delta / 1000
    this.shootTimer += delta

    // Spawn slightly more often and allow 3 at once
    if (this.shootTimer > 6000 + Math.random() * 10000 && this.shootStars.length < 3) {
      this.shootTimer = 0
      this.shootStars.push({
        x: Math.random() * width * 0.55 + width * 0.05,
        y: Math.random() * height * 0.45,
        vx: 220 + Math.random() * 200,
        vy: 55 + Math.random() * 100,
        life: 0,
        maxLife: 750 + Math.random() * 500,
      })
    }

    const g = this.starGraphics
    for (let i = this.shootStars.length - 1; i >= 0; i--) {
      const s = this.shootStars[i]
      s.x += s.vx * dt
      s.y += s.vy * dt
      s.life += delta

      if (s.life > s.maxLife || s.x > width + 20 || s.y > height + 20) {
        this.shootStars.splice(i, 1)
        continue
      }

      const fadeIn  = Math.min(s.life / 120, 1)
      const fadeOut = Math.max(0, 1 - (s.life - s.maxLife * 0.5) / (s.maxLife * 0.5))
      const alpha   = fadeIn * fadeOut
      const speed   = Math.sqrt(s.vx * s.vx + s.vy * s.vy)
      const tailLen = 35 + (speed / 280) * 55
      const dir = Math.atan2(s.vy, s.vx)
      const tx  = s.x - Math.cos(dir) * tailLen
      const ty  = s.y - Math.sin(dir) * tailLen

      // Wide soft glow trail
      g.lineStyle(6, 0x99bbff, alpha * 0.10)
      g.strokeLineShape(new Phaser.Geom.Line(tx, ty, s.x, s.y))

      // Mid glow trail
      g.lineStyle(3, 0xccddff, alpha * 0.35)
      g.strokeLineShape(new Phaser.Geom.Line(tx, ty, s.x, s.y))

      // Bright core trail (shorter)
      const innerTx = s.x - Math.cos(dir) * tailLen * 0.45
      const innerTy = s.y - Math.sin(dir) * tailLen * 0.45
      g.lineStyle(1.5, 0xeef5ff, alpha * 0.90)
      g.strokeLineShape(new Phaser.Geom.Line(innerTx, innerTy, s.x, s.y))

      // Head — glow halo + bright core
      g.fillStyle(0xaaccff, alpha * 0.40)
      g.fillCircle(s.x, s.y, 5)
      g.fillStyle(0xffffff, alpha * 0.95)
      g.fillCircle(s.x, s.y, 2.2)
    }
  }
}
