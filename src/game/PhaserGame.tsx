import { useEffect, useRef, type CSSProperties } from 'react'
import * as Phaser from 'phaser'
import { BootScene } from './scenes/BootScene'
import { SpaceScene } from './scenes/SpaceScene'
import { UIScene } from './scenes/UIScene'

interface PhaserGameProps {
  className?: string
  style?: CSSProperties
}

export function PhaserGame({ className, style }: PhaserGameProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<Phaser.Game | null>(null)

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: 800,
      height: 600,
      backgroundColor: '#000010',
      scene: [BootScene, SpaceScene, UIScene],
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
    }

    gameRef.current = new Phaser.Game(config)

    return () => {
      gameRef.current?.destroy(true)
      gameRef.current = null
    }
  }, [])

  return <div ref={containerRef} className={className} style={style} />
}
