import * as Phaser from 'phaser'

export type GrowthStage = 0 | 1 | 2 | 3 | 4

function drawStage(
  g: Phaser.GameObjects.Graphics,
  x: number,
  y: number,
  stage: GrowthStage
) {
  g.clear()

  // Soil mound
  g.fillStyle(0x8b5e3c, 1)
  g.fillEllipse(x, y + 2, 40, 12)

  switch (stage) {
    case 0:
      g.fillStyle(0xc8a96e, 1)
      g.fillEllipse(x, y - 2, 10, 8)
      break

    case 1:
      g.fillStyle(0x4caf50, 1)
      g.fillRect(x - 2, y - 20, 4, 20)
      g.fillStyle(0x66bb6a, 1)
      g.fillEllipse(x - 10, y - 18, 14, 8)
      g.fillEllipse(x + 10, y - 18, 14, 8)
      break

    case 2:
      g.fillStyle(0x388e3c, 1)
      g.fillRect(x - 2, y - 36, 4, 36)
      g.fillStyle(0x66bb6a, 1)
      g.fillEllipse(x - 14, y - 28, 22, 12)
      g.fillEllipse(x + 14, y - 28, 22, 12)
      g.fillStyle(0x4caf50, 1)
      g.fillEllipse(x - 10, y - 14, 16, 10)
      g.fillEllipse(x + 10, y - 14, 16, 10)
      break

    case 3:
      g.fillStyle(0x2e7d32, 1)
      g.fillRect(x - 3, y - 52, 6, 52)
      g.fillStyle(0x81c784, 1)
      g.fillEllipse(x - 18, y - 38, 28, 14)
      g.fillEllipse(x + 18, y - 38, 28, 14)
      g.fillEllipse(x - 14, y - 20, 22, 12)
      g.fillEllipse(x + 14, y - 20, 22, 12)
      g.fillStyle(0xfce4ec, 1)
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2
        g.fillEllipse(
          x + Math.cos(angle) * 10,
          y - 56 + Math.sin(angle) * 10,
          10, 10
        )
      }
      g.fillStyle(0xffd54f, 1)
      g.fillCircle(x, y - 56, 7)
      break

    case 4:
      g.fillStyle(0x1b5e20, 1)
      g.fillRect(x - 3, y - 60, 6, 60)
      g.fillStyle(0xa5d6a7, 1)
      g.fillEllipse(x - 22, y - 46, 34, 16)
      g.fillEllipse(x + 22, y - 46, 34, 16)
      g.fillEllipse(x - 16, y - 26, 26, 14)
      g.fillEllipse(x + 16, y - 26, 26, 14)
      g.fillEllipse(x, y - 50, 30, 18)
      g.fillStyle(0xe53935, 1)
      g.fillCircle(x - 8, y - 14, 9)
      g.fillCircle(x + 8, y - 14, 9)
      g.fillCircle(x, y - 28, 8)
      g.fillStyle(0xef9a9a, 0.6)
      g.fillCircle(x - 10, y - 17, 3)
      g.fillCircle(x + 6, y - 17, 3)
      g.fillCircle(x - 2, y - 31, 3)
      break
  }
}

export interface PlantHandle {
  setGrowthStage: (stage: GrowthStage) => void
  getStage: () => GrowthStage
}

export function createPlant(
  scene: Phaser.Scene,
  x: number,
  y: number
): PlantHandle {
  const g = scene.add.graphics()
  let currentStage: GrowthStage = 0
  drawStage(g, x, y, 0)

  return {
    setGrowthStage(stage) {
      if (stage === currentStage) return
      currentStage = stage
      drawStage(g, x, y, stage)
    },
    getStage() {
      return currentStage
    },
  }
}
