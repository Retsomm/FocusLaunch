import * as Phaser from 'phaser'
import { createPlant } from '../objects/Plant'
import type { PlantHandle, GrowthStage } from '../objects/Plant'
import { useTimerStore } from '../../stores/timerStore'

// --- Pure drawing functions (no `this`) ---

const TIME_GRADIENTS = {
  morning:   { sky: 0xfff3e0, ground: 0x8d6e63 },
  afternoon: { sky: 0xe3f2fd, ground: 0x795548 },
  evening:   { sky: 0xff8a65, ground: 0x6d4c41 },
  night:     { sky: 0x1a237e, ground: 0x4e342e },
} as const

type TimeOfDay = keyof typeof TIME_GRADIENTS

function getTimeOfDay(): TimeOfDay {
  const h = new Date().getHours()
  if (h >= 5 && h < 11) return 'morning'
  if (h >= 11 && h < 17) return 'afternoon'
  if (h >= 17 && h < 20) return 'evening'
  return 'night'
}

function progressToStage(progress: number): GrowthStage {
  if (progress < 0.2) return 0
  if (progress < 0.4) return 1
  if (progress < 0.6) return 2
  if (progress < 0.8) return 3
  return 4
}

function drawCloud(
  g: Phaser.GameObjects.Graphics,
  x: number,
  y: number,
  scale: number
) {
  g.fillEllipse(x,            y,         50 * scale, 24 * scale)
  g.fillEllipse(x - 18 * scale, y + 6 * scale, 34 * scale, 20 * scale)
  g.fillEllipse(x + 20 * scale, y + 6 * scale, 38 * scale, 20 * scale)
}

function drawBackground(
  g: Phaser.GameObjects.Graphics,
  width: number,
  height: number,
  tod: TimeOfDay
) {
  const { sky: skyColor, ground: groundColor } = TIME_GRADIENTS[tod]
  g.clear()

  const skyH = height * 0.72
  const steps = 20
  const topHex = tod === 'night' ? 0x0d1b4b
    : tod === 'evening'   ? 0xff7043
    : tod === 'morning'   ? 0xffe082
    : 0xbbdefb

  const topColor = Phaser.Display.Color.ValueToColor(topHex)
  const botColor = Phaser.Display.Color.ValueToColor(skyColor)

  for (let i = 0; i < steps; i++) {
    const ratio = i / steps
    const r = Math.round(Phaser.Math.Linear(topColor.red,   botColor.red,   ratio))
    const gv = Math.round(Phaser.Math.Linear(topColor.green, botColor.green, ratio))
    const b = Math.round(Phaser.Math.Linear(topColor.blue,  botColor.blue,  ratio))
    g.fillStyle(Phaser.Display.Color.GetColor(r, gv, b), 1)
    g.fillRect(0, (skyH / steps) * i, width, skyH / steps + 1)
  }

  g.fillStyle(groundColor, 1)
  g.fillRect(0, skyH, width, height - skyH)
  g.fillStyle(0xbcaaa4, 0.3)
  g.fillRect(0, skyH, width, 6)

  if (tod === 'night' || tod === 'evening') {
    g.fillStyle(0xffffff, 0.9)
    const rng = new Phaser.Math.RandomDataGenerator(['seed'])
    for (let i = 0; i < 40; i++) {
      const sx = rng.between(0, width)
      const sy = rng.between(0, skyH * 0.8)
      g.fillCircle(sx, sy, rng.realInRange(1, 2.5))
    }
  }

  if (tod === 'morning' || tod === 'afternoon') {
    g.fillStyle(0xffd54f, 1)
    g.fillCircle(width - 60, 60, 26)
    g.fillStyle(0xffe082, 0.4)
    g.fillCircle(width - 60, 60, 36)
  } else if (tod === 'evening') {
    g.fillStyle(0xff7043, 1)
    g.fillCircle(width - 70, skyH - 30, 30)
  } else {
    g.fillStyle(0xe0e0e0, 1)
    g.fillCircle(width - 70, 50, 20)
    g.fillStyle(0x1a237e, 1)
    g.fillCircle(width - 60, 44, 18)
  }

  if (tod === 'morning' || tod === 'afternoon') {
    g.fillStyle(0xffffff, 0.85)
    drawCloud(g, 80,            55, 0.8)
    drawCloud(g, width * 0.55,  38, 1.0)
    drawCloud(g, width * 0.3,   72, 0.65)
  }

  g.fillStyle(0xd7ccc8, 1)
  for (let fx = 10; fx < width; fx += 28) {
    g.fillRect(fx, skyH - 22, 6, 28)
  }
  g.fillRect(0, skyH - 18, width, 5)
  g.fillRect(0, skyH - 8,  width, 5)
}

// --- Scene (only Phaser lifecycle wiring, no logic) ---

export class GardenScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Graphics
  private plant!: PlantHandle
  private lastStage: GrowthStage = -1 as GrowthStage
  private lastTod: TimeOfDay | '' = ''

  constructor() {
    super({ key: 'GardenScene' })
  }

  create() {
    const { width, height } = this.scale
    this.bg = this.add.graphics()
    drawBackground(this.bg, width, height, getTimeOfDay())
    this.plant = createPlant(this, width / 2, height - 20)
    this.scene.launch('UIScene')
  }

  update() {
    const { progress, isRunning } = useTimerStore.getState()
    const stage = progressToStage(isRunning || progress > 0 ? progress : 0)
    const tod = getTimeOfDay()

    if (stage !== this.lastStage) {
      this.plant.setGrowthStage(stage)
      this.lastStage = stage
    }

    if (tod !== this.lastTod) {
      const { width, height } = this.scale
      drawBackground(this.bg, width, height, tod)
      this.lastTod = tod
    }
  }
}
