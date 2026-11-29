import { useMemo } from 'react'
import { Petal } from './Ornaments'

const COLORS = ['#EAD7D2', '#E3CFA2', '#EAD7D2', '#C98F86', '#EAD7D2']

interface PetalSpec {
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  spin: number
  color: string
  opacity: number
}

/**
 * Subtle falling petals. Deterministic pseudo-random values keep the layout
 * stable between renders. Hidden by CSS when the visitor prefers reduced motion.
 */
export default function Petals({ count = 14 }: { count?: number }) {
  const petals = useMemo<PetalSpec[]>(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (n: number) => {
          const x = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453
          return x - Math.floor(x)
        }
        return {
          left: r(1) * 100,
          size: 14 + r(2) * 14,
          duration: 14 + r(3) * 12,
          delay: -r(4) * 20,
          drift: (r(5) - 0.5) * 140,
          spin: 180 + r(6) * 360,
          color: COLORS[i % COLORS.length],
          opacity: 0.3 + r(7) * 0.3,
        }
      }),
    [count],
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.3,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              '--drift': `${p.drift}px`,
              '--spin': `${p.spin}deg`,
            } as React.CSSProperties
          }
        >
          <Petal fill={p.color} width="100%" height="100%" />
        </span>
      ))}
    </div>
  )
}
