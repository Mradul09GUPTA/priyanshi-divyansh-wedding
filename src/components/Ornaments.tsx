import type { SVGProps } from 'react'

/**
 * Decorative Indian-inspired SVG ornaments, drawn in code so they stay crisp,
 * tiny, and in the palette (gold #C7A66A, maroon #713B35, blush #EAD7D2).
 */

type SvgProps = SVGProps<SVGSVGElement>

const GOLD = '#C7A66A'
const MAROON = '#713B35'
const BLUSH = '#EAD7D2'

/** Marigold-style flower: layered petals around a gold centre. */
export function Flower({ petal = BLUSH, accent = GOLD, ...props }: SvgProps & { petal?: string; accent?: string }) {
  const outer = Array.from({ length: 12 }, (_, i) => i * 30)
  const inner = Array.from({ length: 8 }, (_, i) => i * 45 + 22)
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" focusable="false" {...props}>
      <g>
        {outer.map((a) => (
          <ellipse key={a} cx="0" cy="-30" rx="9" ry="19" fill={petal} stroke={accent} strokeWidth="0.8" transform={`rotate(${a})`} />
        ))}
        {inner.map((a) => (
          <ellipse key={a} cx="0" cy="-17" rx="6.5" ry="13" fill={petal} stroke={accent} strokeWidth="0.8" transform={`rotate(${a})`} />
        ))}
        <circle r="9" fill={accent} />
        <circle r="5" fill={MAROON} opacity="0.85" />
        <circle r="2" fill={accent} />
      </g>
    </svg>
  )
}

/** A single drifting petal (used by the falling-petals layer). */
export function Petal({ fill = BLUSH, ...props }: SvgProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 30 40" aria-hidden="true" focusable="false" {...props}>
      <path d="M15 1 C27 10 29 27 15 39 C1 27 3 10 15 1 Z" fill={fill} />
      <path d="M15 5 C15 15 15 28 15 36" stroke={GOLD} strokeWidth="0.8" fill="none" opacity="0.7" />
    </svg>
  )
}

/** Eight-fold mandala line art. */
export function Mandala({ stroke = GOLD, ...props }: SvgProps & { stroke?: string }) {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5)
  return (
    <svg viewBox="-100 -100 200 200" fill="none" stroke={stroke} strokeWidth="1" aria-hidden="true" focusable="false" {...props}>
      <circle r="96" />
      <circle r="88" strokeDasharray="2 5" />
      <circle r="52" />
      <circle r="20" />
      {rays.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 -52 C10 -66 10 -80 0 -92 C-10 -80 -10 -66 0 -52 Z" />
          <path d="M0 -20 C5 -30 5 -40 0 -50 C-5 -40 -5 -30 0 -20 Z" />
        </g>
      ))}
    </svg>
  )
}

/** Gold divider: line, diamond, lotus, diamond, line. */
export function GoldDivider({ className = '', ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 300 36" className={className} aria-hidden="true" focusable="false" {...props}>
      <line x1="10" y1="18" x2="112" y2="18" stroke={GOLD} strokeWidth="1" />
      <line x1="188" y1="18" x2="290" y2="18" stroke={GOLD} strokeWidth="1" />
      <path d="M118 18 l5 -5 l5 5 l-5 5 z" fill={GOLD} />
      <path d="M172 18 l5 -5 l5 5 l-5 5 z" fill={GOLD} />
      <g transform="translate(150 20)" fill="none" stroke={GOLD} strokeWidth="1.2">
        <path d="M0 -14 C6 -8 6 0 0 6 C-6 0 -6 -8 0 -14 Z" fill={BLUSH} />
        <path d="M-2 4 C-14 2 -18 -6 -16 -10 C-8 -10 -3 -5 -2 4 Z" fill={BLUSH} />
        <path d="M2 4 C14 2 18 -6 16 -10 C8 -10 3 -5 2 4 Z" fill={BLUSH} />
        <path d="M-14 6 H14" />
      </g>
    </svg>
  )
}

/** Corner flourish with vine, leaves and a flower. Rotate/flip via className. */
export function CornerFloral({ className = '', ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true" focusable="false" {...props}>
      <g fill="none" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round">
        <path d="M6 154 C6 80 40 30 154 6" />
        <path d="M6 154 C30 120 40 96 70 74" opacity="0.7" />
        <path d="M30 154 C34 126 52 108 80 98" opacity="0.5" />
      </g>
      {[
        [26, 112, 20],
        [46, 70, 40],
        [92, 36, 60],
        [20, 140, 5],
      ].map(([x, y, r], i) => (
        <path
          key={i}
          d="M0 0 C8 -6 18 -6 24 0 C18 6 8 6 0 0 Z"
          fill={i % 2 ? BLUSH : GOLD}
          stroke={GOLD}
          strokeWidth="0.8"
          opacity="0.9"
          transform={`translate(${x} ${y}) rotate(${-r - 40})`}
        />
      ))}
      {/* Nested <svg> needs explicit size, otherwise it fills the parent and clips the flower. */}
      <Flower x={18} y={110} width={32} height={32} />
      <Flower x={113} y={25} width={20} height={20} />
    </svg>
  )
}

/** Mughal-style multi-foil arch outline, used to frame the invitation. */
export function PalaceArch({ className = '', ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 300 420" className={className} fill="none" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M20 420 V170 C20 150 34 140 46 132 C60 123 66 110 70 96 C76 76 94 66 108 62 C122 58 132 48 142 30 L150 8 L158 30 C168 48 178 58 192 62 C206 66 224 76 230 96 C234 110 240 123 254 132 C266 140 280 150 280 170 V420"
        stroke={GOLD}
        strokeWidth="1.6"
      />
      <path
        d="M38 420 V176 C38 160 48 152 60 144 C76 133 82 118 88 104 C94 90 106 82 120 78 C134 74 144 62 150 44 C156 62 166 74 180 78 C194 82 206 90 212 104 C218 118 224 133 240 144 C252 152 262 160 262 176 V420"
        stroke={GOLD}
        strokeWidth="0.8"
        opacity="0.6"
      />
    </svg>
  )
}

/** Palace skyline silhouette: domes, chhatris and minarets. Fills with currentColor. */
export function PalaceSkyline({ className = '', ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true" focusable="false" {...props}>
      <g fill="currentColor">
        <rect x="0" y="190" width="1200" height="30" />
        {/* central dome */}
        <path d="M520 190 V120 C520 80 560 56 600 18 C640 56 680 80 680 120 V190 Z" />
        <rect x="596" y="0" width="8" height="22" />
        <circle cx="600" cy="4" r="5" />
        {/* side domes */}
        <path d="M380 190 V130 C380 104 404 90 430 66 C456 90 480 104 480 130 V190 Z" />
        <path d="M720 190 V130 C720 104 744 90 770 66 C796 90 820 104 820 130 V190 Z" />
        <rect x="426" y="48" width="8" height="20" />
        <rect x="766" y="48" width="8" height="20" />
        {/* chhatris */}
        <path d="M250 190 V150 H330 V190 Z" />
        <path d="M258 150 C258 128 290 128 290 108 C290 128 322 128 322 150 Z" />
        <path d="M870 190 V150 H950 V190 Z" />
        <path d="M878 150 C878 128 910 128 910 108 C910 128 942 128 942 150 Z" />
        {/* minarets */}
        <rect x="150" y="90" width="14" height="100" />
        <path d="M144 90 C144 70 170 70 170 90 Z" />
        <rect x="1036" y="90" width="14" height="100" />
        <path d="M1030 90 C1030 70 1056 70 1056 90 Z" />
        <rect x="60" y="140" width="10" height="50" />
        <rect x="1130" y="140" width="10" height="50" />
      </g>
    </svg>
  )
}
