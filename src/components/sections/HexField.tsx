type HexNode = {
  x: number
  y: number
  r: number
  /** gold outline | blue outline | filled gold glow */
  kind: 'gold' | 'blue' | 'glow'
  pulse?: boolean
  double?: boolean
  /** 0 = lointain (flou/faible), 1 = milieu, 2 = premier plan */
  depth?: 0 | 1 | 2
  delay?: number
}

type Spark = { x: number; y: number; delay: number; gold?: boolean }
type Link = { a: number; b: number }

/** Signature hexagonale KOBE — réseau neural, profondeur, énergie (zone texte préservée). */
export function HexField({
  density = 'full',
  idPrefix = 'hex',
  className = '',
}: {
  density?: 'full' | 'lite'
  idPrefix?: string
  className?: string
}) {
  const gid = (name: string) => `${idPrefix}-${name}`

  const hexes: HexNode[] =
    density === 'lite'
      ? [
          { x: 10, y: 42, r: 5.0, kind: 'blue', depth: 1 },
          { x: 22, y: 28, r: 4.2, kind: 'gold', pulse: true, delay: 0.4, depth: 2 },
          { x: 34, y: 52, r: 5.5, kind: 'gold', double: true, depth: 1 },
          { x: 48, y: 34, r: 4.0, kind: 'glow', depth: 2 },
          { x: 60, y: 56, r: 4.8, kind: 'blue', pulse: true, delay: 1.8, depth: 1 },
          { x: 72, y: 30, r: 5.2, kind: 'gold', depth: 2 },
          { x: 84, y: 48, r: 4.4, kind: 'glow', pulse: true, delay: 2.6, depth: 1 },
          { x: 94, y: 36, r: 3.8, kind: 'gold', double: true, depth: 2 },
          { x: 16, y: 68, r: 3.4, kind: 'blue', depth: 0 },
          { x: 88, y: 70, r: 3.6, kind: 'gold', depth: 0 },
        ]
      : [
          // Profondeur 0 — grands hex lointains (droite uniquement)
          { x: 78, y: 12, r: 7.2, kind: 'blue', depth: 0 },
          { x: 94, y: 28, r: 6.4, kind: 'gold', depth: 0 },
          { x: 86, y: 78, r: 6.8, kind: 'blue', depth: 0 },
          // Profondeur 1 — réseau principal
          { x: 58, y: 22, r: 4.2, kind: 'gold', pulse: true, delay: 0.2, depth: 1 },
          { x: 70, y: 16, r: 5.5, kind: 'gold', double: true, depth: 1 },
          { x: 82, y: 24, r: 4.8, kind: 'blue', depth: 1 },
          { x: 64, y: 36, r: 3.6, kind: 'glow', depth: 1 },
          { x: 76, y: 38, r: 5.2, kind: 'gold', pulse: true, delay: 1.4, depth: 1 },
          { x: 88, y: 40, r: 4.0, kind: 'gold', depth: 1 },
          { x: 56, y: 48, r: 3.4, kind: 'blue', pulse: true, delay: 2.8, depth: 1 },
          { x: 68, y: 52, r: 4.6, kind: 'gold', double: true, depth: 1 },
          { x: 80, y: 56, r: 5.8, kind: 'glow', pulse: true, delay: 0.9, depth: 1 },
          { x: 92, y: 54, r: 3.8, kind: 'blue', depth: 1 },
          { x: 60, y: 66, r: 4.4, kind: 'gold', depth: 1 },
          { x: 74, y: 70, r: 5.0, kind: 'gold', pulse: true, delay: 2.1, depth: 1 },
          { x: 86, y: 72, r: 3.6, kind: 'blue', depth: 1 },
          // Profondeur 2 — accents proches
          { x: 72, y: 30, r: 2.6, kind: 'glow', pulse: true, delay: 3.2, depth: 2 },
          { x: 84, y: 48, r: 2.4, kind: 'gold', depth: 2 },
          { x: 66, y: 58, r: 2.8, kind: 'blue', pulse: true, delay: 1.1, depth: 2 },
          { x: 90, y: 64, r: 2.2, kind: 'gold', depth: 2 },
        ]

  const links: Link[] =
    density === 'lite'
      ? [
          { a: 0, b: 1 },
          { a: 1, b: 2 },
          { a: 2, b: 3 },
          { a: 3, b: 4 },
          { a: 4, b: 5 },
          { a: 5, b: 6 },
          { a: 6, b: 7 },
          { a: 0, b: 8 },
          { a: 6, b: 9 },
          { a: 3, b: 5 },
        ]
      : [
          // Indices basés sur le tableau full (depth 0 = 0..2, depth 1 = 3..15, depth 2 = 16..19)
          { a: 3, b: 4 },
          { a: 4, b: 5 },
          { a: 3, b: 6 },
          { a: 6, b: 7 },
          { a: 7, b: 8 },
          { a: 5, b: 8 },
          { a: 6, b: 9 },
          { a: 7, b: 10 },
          { a: 8, b: 11 },
          { a: 10, b: 11 },
          { a: 11, b: 12 },
          { a: 9, b: 13 },
          { a: 10, b: 13 },
          { a: 11, b: 14 },
          { a: 13, b: 14 },
          { a: 14, b: 15 },
          { a: 7, b: 16 },
          { a: 11, b: 17 },
          { a: 10, b: 18 },
          { a: 14, b: 19 },
          { a: 0, b: 4 },
          { a: 1, b: 5 },
          { a: 2, b: 15 },
        ]

  const sparks: Spark[] =
    density === 'lite'
      ? [
          { x: 22, y: 28, delay: 0 },
          { x: 48, y: 34, delay: 1.0, gold: true },
          { x: 72, y: 30, delay: 2.0 },
          { x: 84, y: 48, delay: 2.8, gold: true },
          { x: 34, y: 52, delay: 1.5 },
          { x: 94, y: 36, delay: 3.4 },
        ]
      : [
          { x: 70, y: 16, delay: 0 },
          { x: 76, y: 38, delay: 0.8, gold: true },
          { x: 88, y: 40, delay: 1.6 },
          { x: 68, y: 52, delay: 2.2 },
          { x: 80, y: 56, delay: 2.8, gold: true },
          { x: 74, y: 70, delay: 3.4 },
          { x: 92, y: 54, delay: 1.1 },
          { x: 58, y: 22, delay: 4.0 },
          { x: 74.5, y: 12.5, delay: 0.4 },
          { x: 83.5, y: 33.5, delay: 1.9, gold: true },
          { x: 65.2, y: 47.8, delay: 3.1 },
          { x: 90, y: 64, delay: 2.4 },
          { x: 72, y: 30, delay: 3.8, gold: true },
        ]

  const renderHexGroup = (depth: 0 | 1 | 2, opacity: number) => (
    <g opacity={opacity} className={depth === 0 ? 'hex-layer-far' : depth === 2 ? 'hex-layer-near' : 'hex-layer-mid'}>
      {hexes
        .map((h, i) => ({ h, i }))
        .filter(({ h }) => (h.depth ?? 1) === depth)
        .map(({ h, i }) => {
          const points = hexPoints(h.x, h.y, h.r)
          const stroke =
            h.kind === 'blue' ? `url(#${gid('stroke-blue')})` : `url(#${gid('stroke-gold')})`
          const fill = h.kind === 'glow' ? `url(#${gid('fill-glow')})` : 'none'
          return (
            <g
              key={`h-${i}`}
              className={h.pulse ? 'hex-cell hex-cell-pulse' : 'hex-cell'}
              style={h.delay != null ? { animationDelay: `${h.delay}s` } : undefined}
            >
              {h.double && (
                <polygon
                  points={hexPoints(h.x, h.y, h.r * 1.18)}
                  fill="none"
                  stroke={stroke}
                  strokeWidth="0.08"
                  strokeOpacity="0.35"
                />
              )}
              <polygon
                points={points}
                fill={fill}
                stroke={stroke}
                strokeWidth={h.kind === 'glow' ? 0.14 : density === 'lite' ? 0.26 : depth === 2 ? 0.24 : 0.18}
              />
            </g>
          )
        })}
    </g>
  )

  return (
    <svg
      className={`hex-field pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid('stroke-gold')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDCF02" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#F6A002" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={gid('stroke-blue')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1FC3FB" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0071FC" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id={gid('fill-glow')} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FDCF02" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#FDC002" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FDC002" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gid('energy-wave')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0071FC" stopOpacity="0" />
          <stop offset="35%" stopColor="#1FC3FB" stopOpacity="0.22" />
          <stop offset="70%" stopColor="#FDC002" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FDC002" stopOpacity="0" />
        </linearGradient>
        <filter id={gid('soft-glow')} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="0.35" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {density === 'full' && (
        <g className="hex-energy" opacity="0.55">
          <path
            className="hex-energy-path"
            d="M58 54 C68 46, 78 62, 88 50 S100 42, 108 48"
            fill="none"
            stroke={`url(#${gid('energy-wave')})`}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            className="hex-energy-path hex-energy-path-delayed"
            d="M62 66 C72 58, 82 72, 92 60 S104 52, 110 56"
            fill="none"
            stroke={`url(#${gid('energy-wave')})`}
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>
      )}

      {density === 'lite' && (
        <g className="hex-energy" opacity="0.45">
          <path
            className="hex-energy-path"
            d="M0 55 C20 42, 40 68, 60 50 S85 40, 100 55"
            fill="none"
            stroke={`url(#${gid('energy-wave')})`}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      )}

      <g className="hex-links">
        {links.map((link, i) => {
          const from = hexes[link.a]
          const to = hexes[link.b]
          if (!from || !to) return null
          return (
            <line
              key={`l-${i}`}
              className="hex-link"
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="#1FC3FB"
              strokeOpacity={density === 'lite' ? 0.28 : 0.2}
              strokeWidth="0.12"
            />
          )
        })}
      </g>

      <g filter={`url(#${gid('soft-glow')})`}>
        {renderHexGroup(0, density === 'full' ? 0.28 : 0.4)}
        {renderHexGroup(1, 0.92)}
        {renderHexGroup(2, 1)}
      </g>

      <g className="hex-sparks">
        {sparks.map((s, i) => (
          <circle
            key={`s-${i}`}
            className="hex-spark"
            cx={s.x}
            cy={s.y}
            r={s.gold ? 0.42 : 0.36}
            fill={s.gold ? '#FDC002' : '#1FC3FB'}
            style={{ animationDelay: `${s.delay}s` }}
          />
        ))}
      </g>

      {density === 'full' && (
        <g className="hex-particles">
          {[
            [62, 28],
            [78, 22],
            [90, 34],
            [70, 46],
            [84, 50],
            [66, 62],
            [88, 66],
            [56, 40],
            [94, 48],
            [72, 78],
            [80, 18],
            [92, 72],
          ].map(([x, y], i) => (
            <circle
              key={`p-${i}`}
              className="hex-particle"
              cx={x}
              cy={y}
              r={0.18}
              fill={i % 3 === 0 ? '#FDC002' : '#1FC3FB'}
              fillOpacity="0.55"
              style={{ animationDelay: `${i * 0.55}s` }}
            />
          ))}
        </g>
      )}
    </svg>
  )
}

function hexPoints(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30)
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
  }).join(' ')
}
