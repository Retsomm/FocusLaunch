import * as Phaser from 'phaser'
import { useTimerStore } from '../../stores/timerStore'

export type SpaceEventType = 'meteor' | 'comet' | 'ufo' | 'planet' | 'alien' | 'satellite'

interface EventConfig {
  type: SpaceEventType
  weight: number      // relative spawn probability
  coinMin: number
  coinMax: number
  radius: number
  speed: number       // px per second
}

const EVENT_CONFIGS: EventConfig[] = [
  { type: 'meteor',    weight: 35, coinMin: 3,  coinMax: 8,  radius: 22, speed: 120 },
  { type: 'satellite', weight: 25, coinMin: 5,  coinMax: 10, radius: 20, speed: 80  },
  { type: 'comet',     weight: 20, coinMin: 8,  coinMax: 15, radius: 18, speed: 150 },
  { type: 'alien',     weight: 10, coinMin: 12, coinMax: 22, radius: 24, speed: 60  },
  { type: 'ufo',       weight: 6,  coinMin: 18, coinMax: 32, radius: 28, speed: 50  },
  { type: 'planet',    weight: 4,  coinMin: 25, coinMax: 50, radius: 32, speed: 35  },
]

const TOTAL_WEIGHT = EVENT_CONFIGS.reduce((s, c) => s + c.weight, 0)

function pickType(): EventConfig {
  let r = Math.random() * TOTAL_WEIGHT
  for (const cfg of EVENT_CONFIGS) {
    r -= cfg.weight
    if (r <= 0) return cfg
  }
  return EVENT_CONFIGS[0]
}

// ---- individual event drawing ----

function drawMeteor(g: Phaser.GameObjects.Graphics): void {
  // Trail
  g.fillStyle(0xffaa44, 0.25)
  g.fillEllipse(-18, 0, 32, 12)
  g.fillStyle(0xff6600, 0.15)
  g.fillEllipse(-32, 0, 28, 8)
  // Rock body
  g.fillStyle(0x8b7355, 1)
  g.fillCircle(0, 0, 14)
  g.fillStyle(0x7a6248, 1)
  g.fillCircle(4, -4, 9)
  // Cracks
  g.lineStyle(1, 0x554433, 0.8)
  g.strokeLineShape(new Phaser.Geom.Line(-4, -2, 2, 6))
  g.strokeLineShape(new Phaser.Geom.Line(2, -6, -2, 0))
}

function drawComet(g: Phaser.GameObjects.Graphics, time: number): void {
  const t = time * 0.008
  // Long tail
  g.fillStyle(0x88ddff, 0.15)
  g.fillTriangle(-50, -10, -50, 10, 0, 0)
  g.fillStyle(0xaaeeff, 0.3)
  g.fillTriangle(-35, -6, -35, 6, 0, 0)
  g.fillStyle(0xddeeff, 0.5)
  g.fillTriangle(-20, -4, -20, 4, 0, 0)
  // Core
  const glow = Math.sin(t) * 0.2 + 0.8
  g.fillStyle(0xffffff, glow)
  g.fillCircle(0, 0, 9)
  g.fillStyle(0xaaddff, 0.7)
  g.fillCircle(0, 0, 14)
}

function drawAlien(g: Phaser.GameObjects.Graphics, time: number): void {
  const t = time * 0.005
  const bob = Math.sin(t) * 3
  // Bubble
  g.fillStyle(0x44ff88, 0.15)
  g.fillCircle(0, bob, 22)
  g.lineStyle(1.5, 0x44ff88, 0.5)
  g.strokeCircle(0, bob, 22)
  // Body
  g.fillStyle(0x22cc66, 1)
  g.fillEllipse(0, bob + 4, 22, 18)
  // Head
  g.fillStyle(0x33dd77, 1)
  g.fillEllipse(0, bob - 5, 18, 16)
  // Eyes
  g.fillStyle(0x000000, 1)
  g.fillEllipse(-5, bob - 6, 5, 7)
  g.fillEllipse(5, bob - 6, 5, 7)
  g.fillStyle(0xffffff, 0.9)
  g.fillCircle(-4, bob - 7, 1.5)
  g.fillCircle(6, bob - 7, 1.5)
  // Antennae
  g.lineStyle(1.5, 0x22cc66, 1)
  g.strokeLineShape(new Phaser.Geom.Line(-4, bob - 13, -8, bob - 20))
  g.strokeLineShape(new Phaser.Geom.Line(4, bob - 13, 8, bob - 20))
  g.fillStyle(0x44ff88, 1)
  g.fillCircle(-8, bob - 20, 2.5)
  g.fillCircle(8, bob - 20, 2.5)
}

function drawUFO(g: Phaser.GameObjects.Graphics, time: number): void {
  const t = time * 0.004
  const spin = t % (Math.PI * 2)
  // Bottom hull
  g.fillStyle(0x88aacc, 1)
  g.fillEllipse(0, 4, 56, 18)
  // Rim lights
  for (let i = 0; i < 6; i++) {
    const a = spin + (i / 6) * Math.PI * 2
    const lx = Math.cos(a) * 20
    const ly = 4 + Math.sin(a) * 5
    const col = i % 2 === 0 ? 0xffff44 : 0xff4444
    g.fillStyle(col, 0.9)
    g.fillCircle(lx, ly, 3)
  }
  // Top dome
  g.fillStyle(0xaaccee, 0.85)
  g.fillEllipse(0, -4, 30, 20)
  g.fillStyle(0xddeeff, 0.5)
  g.fillEllipse(-4, -8, 12, 8)
  // Beam
  g.fillStyle(0xffffaa, 0.12)
  g.fillTriangle(-18, 10, 18, 10, 0, 38)
}

function drawPlanet(g: Phaser.GameObjects.Graphics, variant: number): void {
  const cols = [
    { body: 0x4488ff, band1: 0x2266dd, band2: 0x88aaff, ring: 0xaaccff },
    { body: 0xff8844, band1: 0xdd5522, band2: 0xffaa66, ring: 0xffddaa },
    { body: 0x88cc44, band1: 0x558822, band2: 0xaaee66, ring: 0xccff88 },
  ]
  const c = cols[variant % cols.length]
  // Ring (back half)
  g.fillStyle(c.ring, 0.35)
  g.fillEllipse(0, 0, 60, 14)
  // Planet body
  g.fillStyle(c.body, 1)
  g.fillCircle(0, 0, 20)
  // Surface bands
  g.fillStyle(c.band1, 0.5)
  g.fillEllipse(0, -4, 36, 8)
  g.fillStyle(c.band2, 0.3)
  g.fillEllipse(0, 4, 30, 6)
  // Highlight
  g.fillStyle(0xffffff, 0.2)
  g.fillEllipse(-6, -7, 10, 6)
  // Ring (front half)
  g.lineStyle(3, c.ring, 0.6)
  g.beginPath()
  g.arc(0, 0, 30, 0.2, Math.PI - 0.2)
  g.strokePath()
}

function drawSatellite(g: Phaser.GameObjects.Graphics, time: number): void {
  const t = time * 0.003
  // Solar panels
  g.fillStyle(0x2244aa, 1)
  g.fillRect(-32, -6, 22, 12)
  g.fillRect(10, -6, 22, 12)
  // Panel grid
  g.lineStyle(1, 0x4466dd, 0.5)
  for (let i = 1; i < 4; i++) {
    g.strokeLineShape(new Phaser.Geom.Line(-32 + i * 5, -6, -32 + i * 5, 6))
    g.strokeLineShape(new Phaser.Geom.Line(10 + i * 5, -6, 10 + i * 5, 6))
  }
  g.strokeLineShape(new Phaser.Geom.Line(-32, 0, -10, 0))
  g.strokeLineShape(new Phaser.Geom.Line(10, 0, 32, 0))
  // Body
  g.fillStyle(0x888888, 1)
  g.fillRect(-10, -8, 20, 16)
  g.fillStyle(0xaaaaaa, 1)
  g.fillRect(-8, -6, 16, 12)
  // Antenna
  g.lineStyle(2, 0xcccccc, 1)
  g.strokeLineShape(new Phaser.Geom.Line(0, -8, 0, -18))
  g.fillStyle(0xffffff, 1)
  g.fillCircle(0, -19, 3)
  // Blinking light
  const blink = Math.sin(t * 2) > 0 ? 0xff2222 : 0x880000
  g.fillStyle(blink, 1)
  g.fillCircle(8, -6, 2.5)
}

// ---- SpaceEvent class ----

class SpaceEvent {
  readonly type: SpaceEventType
  readonly coins: number
  private radius: number
  private variant: number

  x: number
  y: number
  vx: number
  vy: number

  private g: Phaser.GameObjects.Graphics
  private pulseG: Phaser.GameObjects.Graphics
  lifetime = 0
  private maxLifetime = 9000  // ms
  private pulseTime = 0
  collected = false
  private readonly AUTO_COLLECT_MS = 1000

  constructor(scene: Phaser.Scene, cfg: EventConfig, experience: number) {
    this.type = cfg.type
    this.radius = cfg.radius
    this.variant = Math.floor(Math.random() * 3)

    const coinScale = 1 + Math.min(experience * 0.08, 2)
    this.coins = Math.round(
      (cfg.coinMin + Math.random() * (cfg.coinMax - cfg.coinMin)) * coinScale
    )

    const { width, height } = scene.scale
    const edge = Math.floor(Math.random() * 4)
    const margin = 60

    if (edge === 0) {
      // from top
      this.x = margin + Math.random() * (width - margin * 2)
      this.y = -margin
      this.vx = (Math.random() - 0.5) * cfg.speed * 0.6
      this.vy = cfg.speed * (0.5 + Math.random() * 0.5)
    } else if (edge === 1) {
      // from right
      this.x = width + margin
      this.y = margin + Math.random() * (height - margin * 2)
      this.vx = -cfg.speed * (0.5 + Math.random() * 0.5)
      this.vy = (Math.random() - 0.5) * cfg.speed * 0.6
    } else if (edge === 2) {
      // from bottom
      this.x = margin + Math.random() * (width - margin * 2)
      this.y = height + margin
      this.vx = (Math.random() - 0.5) * cfg.speed * 0.6
      this.vy = -cfg.speed * (0.5 + Math.random() * 0.5)
    } else {
      // from left
      this.x = -margin
      this.y = margin + Math.random() * (height - margin * 2)
      this.vx = cfg.speed * (0.5 + Math.random() * 0.5)
      this.vy = (Math.random() - 0.5) * cfg.speed * 0.6
    }

    this.pulseG = scene.add.graphics()
    this.g = scene.add.graphics()
  }

  update(delta: number, time: number): void {
    if (this.collected) return
    this.lifetime += delta
    this.pulseTime += delta

    const dt = delta / 1000
    this.x += this.vx * dt
    this.y += this.vy * dt

    // Pulse hint ring (fades in/out)
    this.pulseG.clear()
    const pulsePhase = (this.pulseTime % 1200) / 1200
    if (pulsePhase < 0.6) {
      const alpha = Math.sin(pulsePhase * Math.PI / 0.6) * 0.4
      const r = this.radius + 8 + pulsePhase * 12
      this.pulseG.lineStyle(2, 0xffffff, alpha)
      this.pulseG.strokeCircle(this.x, this.y, r)
    }

    // Draw event sprite
    this.g.clear()
    this.g.setPosition(this.x, this.y)

    // Fade out near end of lifetime
    const lifeRatio = this.lifetime / this.maxLifetime
    const alpha = lifeRatio > 0.75 ? 1 - (lifeRatio - 0.75) / 0.25 : 1
    this.g.setAlpha(alpha)

    switch (this.type) {
      case 'meteor':    drawMeteor(this.g);                  break
      case 'comet':     drawComet(this.g, time);              break
      case 'alien':     drawAlien(this.g, time);              break
      case 'ufo':       drawUFO(this.g, time);                break
      case 'planet':    drawPlanet(this.g, this.variant);     break
      case 'satellite': drawSatellite(this.g, time);          break
    }
  }

  collect(scene: Phaser.Scene): void {
    this.collected = true
    this.pulseG.destroy()
    this.g.destroy()

    // Burst effect
    const burst = scene.add.graphics()
    burst.setPosition(this.x, this.y)
    burst.fillStyle(0xffdd44, 0.9)
    burst.fillCircle(0, 0, 16)
    burst.fillStyle(0xffffff, 0.7)
    burst.fillCircle(0, 0, 8)

    scene.tweens.add({
      targets: burst,
      scaleX: 2.5,
      scaleY: 2.5,
      alpha: 0,
      duration: 400,
      ease: 'Power2',
      onComplete: () => burst.destroy(),
    })

    // Floating "+N coins" text
    const label = scene.add.text(this.x, this.y - 10, `+${this.coins} 🪙`, {
      fontSize: '16px',
      fontFamily: 'monospace',
      color: '#ffee44',
      stroke: '#000000',
      strokeThickness: 3,
    })
    label.setOrigin(0.5, 1)

    scene.tweens.add({
      targets: label,
      y: this.y - 55,
      alpha: 0,
      duration: 1200,
      ease: 'Power1',
      onComplete: () => label.destroy(),
    })

    useTimerStore.getState().addCoins(this.coins)
  }

  isExpired(width: number, height: number): boolean {
    if (this.collected) return true
    if (this.lifetime >= this.maxLifetime) return true
    const margin = 80
    return (
      this.x < -margin || this.x > width + margin ||
      this.y < -margin || this.y > height + margin
    )
  }

  destroy(): void {
    if (!this.collected) {
      this.pulseG.destroy()
      this.g.destroy()
    }
  }

  shouldAutoCollect(): boolean {
    return !this.collected && this.lifetime >= this.AUTO_COLLECT_MS
  }
}

// ---- Manager ----

export class SpaceEventManager {
  private scene: Phaser.Scene
  private events: SpaceEvent[] = []
  private spawnTimer = 0
  private nextSpawn = 0
  private readonly MAX_EVENTS = 4

  constructor(scene: Phaser.Scene) {
    this.scene = scene
    this.scheduleNext()
  }

  private scheduleNext(): void {
    this.nextSpawn = 18000 + Math.random() * 22000  // 18-40s
  }

  update(delta: number, time: number): void {
    const { width, height } = this.scene.scale

    // Spawn
    this.spawnTimer += delta
    if (this.spawnTimer >= this.nextSpawn && this.events.length < this.MAX_EVENTS) {
      this.spawn()
      this.spawnTimer = 0
      this.scheduleNext()
    }

    // Update, auto-collect, and cull
    for (let i = this.events.length - 1; i >= 0; i--) {
      const ev = this.events[i]
      ev.update(delta, time)
      if (ev.shouldAutoCollect()) {
        ev.collect(this.scene)
      }
      if (ev.isExpired(width, height)) {
        ev.destroy()
        this.events.splice(i, 1)
      }
    }
  }

  private spawn(): void {
    const { totalPomodoros } = useTimerStore.getState()
    const cfg = pickType()
    this.events.push(new SpaceEvent(this.scene, cfg, totalPomodoros))
  }

  destroyAll(): void {
    for (const ev of this.events) ev.destroy()
    this.events = []
  }
}
