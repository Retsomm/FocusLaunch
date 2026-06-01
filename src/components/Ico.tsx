import type { CSSProperties } from 'react'

type IconName =
  | 'rocket' | 'list' | 'cart' | 'clock' | 'coin' | 'globe'
  | 'play' | 'reset' | 'plus' | 'check' | 'star' | 'bolt'
  | 'target' | 'chevron' | 'gear'

interface IcoProps {
  name: IconName
  size?: number
  color?: string
  stroke?: number
  style?: CSSProperties
}

export function Ico({ name, size = 16, color = 'currentColor', stroke = 1.7, style }: IcoProps) {
  const p = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none' as const,
    stroke: color,
    strokeWidth: stroke,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    style: { display: 'block', flex: 'none' as const, ...style },
  }

  const paths: Record<IconName, React.ReactNode> = {
    rocket: (
      <>
        <path d="M12 3c3 1.5 4.5 4.5 4.5 8 0 2-1 4-2 5.5h-5C8.5 15 7.5 13 7.5 11 7.5 7.5 9 4.5 12 3Z" />
        <circle cx="12" cy="9.5" r="1.8" />
        <path d="M9.5 16.5 7 19m7.5-2.5L17 19M10.5 19.5l1.5 2 1.5-2" />
      </>
    ),
    list: (
      <>
        <path d="M8 6h12M8 12h12M8 18h12" />
        <circle cx="4" cy="6" r="0.6" />
        <circle cx="4" cy="12" r="0.6" />
        <circle cx="4" cy="18" r="0.6" />
      </>
    ),
    cart: (
      <>
        <path d="M4 5h2l1.5 10h10l1.5-7H7" />
        <circle cx="9" cy="19" r="1.2" />
        <circle cx="17" cy="19" r="1.2" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
    coin: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="5" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.5 2.4 2.5 14.6 0 17M12 3.5c-2.5 2.4-2.5 14.6 0 17" />
      </>
    ),
    play: <path d="M8 5.5 18 12 8 18.5Z" fill={color} stroke="none" />,
    reset: (
      <>
        <path d="M5 12a7 7 0 1 0 2-5" />
        <path d="M6.5 3.5 7 7l-3.5.4" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    check: <path d="M5 12.5 10 17 19 6.5" />,
    star: (
      <path
        d="M12 4l2.3 5 5.4.5-4.1 3.6 1.3 5.3L12 20.7 7.1 23.9l1.3-5.3-4.1-3.6 5.4-.5Z"
        transform="scale(0.86) translate(2 -1)"
      />
    ),
    bolt: <path d="M13 3 5 13h6l-1 8 8-11h-6Z" />,
    target: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="0.8" fill={color} />
      </>
    ),
    chevron: <path d="M9 6l6 6-6 6" />,
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
      </>
    ),
  }

  return <svg {...p}>{paths[name] ?? null}</svg>
}
