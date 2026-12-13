import { useCallback, useEffect, useId, useMemo, useRef, type CSSProperties, type PointerEvent } from 'react'
import { shouldSimplifyMotion } from '../../lib/animation'

type HexNode = {
  x: number
  y: number
  r: number
  kind: 'gold' | 'blue' | 'glow' | 'cyan'
  pulse?: boolean
  double?: boolean
  depth?: 0 | 1 | 2
  delay?: number
  duration?: number
  highlight?: boolean
}

type Spark = { x: number; y: number; delay: number; gold?: boolean }
type Link = { a: number; b: number }

type HexFieldProps = {
  density?: 'full' | 'lite'
  idPrefix?: string
  className?: string
  /** Interaction curseur (desktop) — désactivée en lite / touch / reduced-motion */
  interactive?: boolean
}

/** Signature hexagonale KOBE — profondeur, lumière, réseau (zone texte préservée via mask parent). */
export function HexField({
  density = 'full',
  idPrefix,
  className = '',
  interactive = false,
}: HexFieldProps) {
  const reactId = useId().replace(/:/g, '')
  const prefix = idPrefix ?? `hex-${reactId}`
  const gid = useCallback((name: string) => `${prefix}-${name}`, [prefix])
  const rootRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const rafRef = useRef(0)

  const { hexes, links, sparks, particles } = useMemo(
    () => buildField(density),
    [density],
  )

  const enablePointer =
    interactive && density === 'full' && typeof window !== 'undefined'

  useEffect(() => {
    if (!enablePointer) return
    if (shouldSimplifyMotion()) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const root = rootRef.current
    if (!root) return

    // Point de départ hors zone texte (droite)
    root.style.setProperty('--hex-mx', '72%')
    root.style.setProperty('--hex-my', '42%')
  }, [enablePointer])

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!enablePointer || shouldSimplifyMotion()) return
    if (e.pointerType === 'touch') return

    const root = rootRef.current
    if (!root) return

    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      const rect = root.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      root.style.setProperty('--hex-mx', `${x.toFixed(2)}%`)
      root.style.setProperty('--hex-my', `${y.toFixed(2)}%`)

      const svg = svgRef.current
      if (!svg) return
      const cells = svg.querySelectorAll<SVGGElement>('.hex-cell[data-hx]')
      cells.forEach((cell) => {
        const hx = Number(cell.dataset.hx)
        const hy = Number(cell.dataset.hy)
        const dist = Math.hypot(hx - x, hy - y)
        const near = dist < 18
        cell.classList.toggle('hex-cell-near', near)
        if (near) {
          const boost = Math.max(0, 1 - dist / 18)
          cell.style.setProperty('--hex-near', boost.toFixed(3))
        } else {
          cell.style.removeProperty('--hex-near')
        }
      })
    })
  }

  const onPointerLeave = () => {
    const root = rootRef.current
    if (!root) return
    root.style.setProperty('--hex-mx', '72%')
    root.style.setProperty('--hex-my', '42%')
    const svg = svgRef.current
    svg?.querySelectorAll<SVGGElement>('.hex-cell-near').forEach((cell) => {
      cell.classList.remove('hex-cell-near')
      cell.style.removeProperty('--hex-near')
    })
  }

  const renderHexGroup = (depth: 0 | 1 | 2, opacity: number) => (
    <g
      opacity={opacity}
      className={
        depth === 0 ? 'hex-layer-far' : depth === 2 ? 'hex-layer-near' : 'hex-layer-mid'
      }
    >
      {hexes
        .map((h, i) => ({ h, i }))
        .filter(({ h }) => (h.depth ?? 1) === depth)
        .map(({ h, i }) => {
          const points = hexPoints(h.x, h.y, h.r)
          const stroke =
            h.kind === 'gold'
              ? `url(#${gid('stroke-gold')})`
              : h.kind === 'cyan'
                ? `url(#${gid('stroke-cyan')})`
                : `url(#${gid('stroke-blue')})`
          const fill = h.kind === 'glow' ? `url(#${gid('fill-glow')})` : 'none'
          return (
            <g
              key={`h-${i}`}
              className={[
                'hex-cell',
                h.pulse ? 'hex-cell-pulse' : '',
                h.highlight ? 'hex-cell-accent' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              data-hx={h.x}
              data-hy={h.y}
              style={
                {
                  animationDelay: h.delay != null ? `${h.delay}s` : undefined,
                  animationDuration: h.duration != null ? `${h.duration}s` : undefined,
                } as CSSProperties
              }
            >
              {h.double && (
                <polygon
                  points={hexPoints(h.x, h.y, h.r * 1.2)}
                  fill="none"
                  stroke={stroke}
                  strokeWidth="0.07"
                  strokeOpacity="0.32"
                />
              )}
              <polygon
                points={points}
                fill={fill}
                stroke={stroke}
                strokeWidth={
                  h.kind === 'glow'
                    ? 0.15
                    : density === 'lite'
                      ? 0.26
                      : depth === 2
                        ? 0.26
                        : depth === 0
                          ? 0.14
                          : 0.19
                }
              />
              {h.highlight && (
                <circle
                  cx={h.x}
                  cy={h.y}
                  r={h.r * 0.22}
                  fill={h.kind === 'gold' ? '#FDC002' : '#1FC3FB'}
                  fillOpacity="0.35"
                  className="hex-core"
                />
              )}
            </g>
          )
        })}
    </g>
  )

  const field = (
    <svg
      ref={svgRef}
      className={`hex-field pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid('stroke-gold')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDCF02" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#F6A002" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={gid('stroke-blue')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1FC3FB" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0071FC" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={gid('stroke-cyan')} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#01CBFD" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0071FC" stopOpacity="0.28" />
        </linearGradient>
        <radialGradient id={gid('fill-glow')} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FDCF02" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#FDC002" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FDC002" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gid('energy-wave')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0071FC" stopOpacity="0" />
          <stop offset="35%" stopColor="#1FC3FB" stopOpacity="0.22" />
          <stop offset="70%" stopColor="#FDC002" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#FDC002" stopOpacity="0" />
        </linearGradient>
        <filter id={gid('soft-glow')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="0.32" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {density === 'full' && (
        <g className="hex-energy" opacity="0.5">
          <path
            className="hex-energy-path"
            d="M54 58 C66 48, 78 64, 90 52 S102 40, 110 46"
            fill="none"
            stroke={`url(#${gid('energy-wave')})`}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="hex-energy-path hex-energy-path-delayed"
            d="M60 72 C72 62, 84 78, 96 66 S108 54, 114 58"
            fill="none"
            stroke={`url(#${gid('energy-wave')})`}
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>
      )}

      {density === 'lite' && (
        <g className="hex-energy" opacity="0.4">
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
            <g key={`l-${i}`}>
              <line
                className="hex-link"
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="#1FC3FB"
                strokeOpacity={density === 'lite' ? 0.26 : 0.18}
                strokeWidth="0.11"
              />
              {density === 'full' && i % 3 === 0 && (
                <circle r="0.28" fill="#01CBFD" className="hex-link-pulse" opacity="0.7">
                  <animateMotion
                    dur={`${3.8 + (i % 4) * 0.7}s`}
                    begin={`${(i % 5) * 0.45}s`}
                    repeatCount="indefinite"
                    path={`M${from.x},${from.y} L${to.x},${to.y}`}
                  />
                </circle>
              )}
            </g>
          )
        })}
      </g>

      <g filter={`url(#${gid('soft-glow')})`}>
        {renderHexGroup(0, density === 'full' ? 0.26 : 0.38)}
        {renderHexGroup(1, 0.9)}
        {renderHexGroup(2, 1)}
      </g>

      <g className="hex-sparks">
        {sparks.map((s, i) => (
          <circle
            key={`s-${i}`}
            className="hex-spark"
            cx={s.x}
            cy={s.y}
            r={s.gold ? 0.4 : 0.34}
            fill={s.gold ? '#FDC002' : '#1FC3FB'}
            style={{ animationDelay: `${s.delay}s`, animationDuration: `${4.2 + (i % 4) * 0.6}s` }}
          />
        ))}
      </g>

      {density === 'full' && (
        <g className="hex-particles">
          {particles.map(([x, y], i) => (
            <circle
              key={`p-${i}`}
              className="hex-particle"
              cx={x}
              cy={y}
              r={0.16}
              fill={i % 3 === 0 ? '#FDC002' : i % 2 === 0 ? '#01CBFD' : '#1FC3FB'}
              fillOpacity="0.5"
              style={{ animationDelay: `${i * 0.48}s`, animationDuration: `${5 + (i % 3)}s` }}
            />
          ))}
        </g>
      )}
    </svg>
  )

  if (!interactive) {
    return field
  }

  return (
    <div
      ref={rootRef}
      className="hex-field-interactive absolute inset-0"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={
        {
          '--hex-mx': '72%',
          '--hex-my': '42%',
        } as CSSProperties
      }
    >
      {field}
      <div className="hex-cursor-glow pointer-events-none absolute inset-0" aria-hidden="true" />
    </div>
  )
}

function buildField(density: 'full' | 'lite'): {
  hexes: HexNode[]
  links: Link[]
  sparks: Spark[]
  particles: [number, number][]
} {
  if (density === 'lite') {
    const hexes: HexNode[] = [
      { x: 10, y: 42, r: 5.0, kind: 'blue', depth: 1 },
      { x: 22, y: 28, r: 4.2, kind: 'gold', pulse: true, delay: 0.4, duration: 7.2, depth: 2 },
      { x: 34, y: 52, r: 5.5, kind: 'gold', double: true, depth: 1 },
      { x: 48, y: 34, r: 4.0, kind: 'glow', depth: 2 },
      { x: 60, y: 56, r: 4.8, kind: 'cyan', pulse: true, delay: 1.8, duration: 5.8, depth: 1 },
      { x: 72, y: 30, r: 5.2, kind: 'gold', depth: 2 },
      { x: 84, y: 48, r: 4.4, kind: 'glow', pulse: true, delay: 2.6, duration: 8.1, depth: 1 },
      { x: 94, y: 36, r: 3.8, kind: 'gold', double: true, depth: 2 },
      { x: 16, y: 68, r: 3.4, kind: 'blue', depth: 0 },
      { x: 88, y: 70, r: 3.6, kind: 'gold', depth: 0 },
    ]
    return {
      hexes,
      links: [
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
      ],
      sparks: [
        { x: 22, y: 28, delay: 0 },
        { x: 48, y: 34, delay: 1.0, gold: true },
        { x: 72, y: 30, delay: 2.0 },
        { x: 84, y: 48, delay: 2.8, gold: true },
        { x: 34, y: 52, delay: 1.5 },
        { x: 94, y: 36, delay: 3.4 },
      ],
      particles: [],
    }
  }

  // Full — densité enrichie à droite, respiration à gauche (mask Hero)
  const hexes: HexNode[] = [
    // Profondeur 0 — lointain
    { x: 76, y: 8, r: 8.0, kind: 'blue', depth: 0 },
    { x: 94, y: 22, r: 6.8, kind: 'gold', depth: 0 },
    { x: 88, y: 82, r: 7.2, kind: 'cyan', depth: 0 },
    { x: 62, y: 88, r: 5.6, kind: 'blue', depth: 0 },
    // Profondeur 1 — réseau
    { x: 54, y: 18, r: 3.8, kind: 'gold', pulse: true, delay: 0.15, duration: 7.4, depth: 1 },
    { x: 66, y: 12, r: 5.6, kind: 'gold', double: true, highlight: true, depth: 1 },
    { x: 80, y: 18, r: 4.6, kind: 'cyan', pulse: true, delay: 1.1, duration: 6.2, depth: 1 },
    { x: 92, y: 30, r: 3.9, kind: 'blue', depth: 1 },
    { x: 58, y: 32, r: 3.2, kind: 'glow', depth: 1 },
    { x: 72, y: 34, r: 5.0, kind: 'gold', pulse: true, delay: 2.0, duration: 8.5, highlight: true, depth: 1 },
    { x: 86, y: 42, r: 4.2, kind: 'gold', depth: 1 },
    { x: 52, y: 46, r: 3.5, kind: 'blue', pulse: true, delay: 3.1, duration: 5.6, depth: 1 },
    { x: 64, y: 50, r: 4.8, kind: 'gold', double: true, depth: 1 },
    { x: 78, y: 54, r: 5.6, kind: 'glow', pulse: true, delay: 0.7, duration: 7.0, highlight: true, depth: 1 },
    { x: 92, y: 56, r: 3.6, kind: 'cyan', depth: 1 },
    { x: 56, y: 64, r: 4.0, kind: 'gold', depth: 1 },
    { x: 70, y: 68, r: 5.1, kind: 'gold', pulse: true, delay: 2.4, duration: 9.0, depth: 1 },
    { x: 84, y: 72, r: 3.7, kind: 'blue', pulse: true, delay: 1.6, duration: 6.8, depth: 1 },
    { x: 96, y: 68, r: 3.2, kind: 'gold', depth: 1 },
    // Profondeur 2 — accents proches
    { x: 68, y: 26, r: 2.4, kind: 'glow', pulse: true, delay: 3.4, duration: 5.2, depth: 2 },
    { x: 82, y: 36, r: 2.2, kind: 'cyan', depth: 2 },
    { x: 74, y: 46, r: 2.6, kind: 'gold', pulse: true, delay: 0.9, duration: 6.4, depth: 2 },
    { x: 88, y: 60, r: 2.1, kind: 'blue', depth: 2 },
    { x: 62, y: 58, r: 2.5, kind: 'cyan', pulse: true, delay: 2.8, duration: 7.6, depth: 2 },
  ]

  const links: Link[] = [
    { a: 4, b: 5 },
    { a: 5, b: 6 },
    { a: 6, b: 7 },
    { a: 4, b: 8 },
    { a: 8, b: 9 },
    { a: 9, b: 10 },
    { a: 6, b: 10 },
    { a: 8, b: 11 },
    { a: 9, b: 12 },
    { a: 10, b: 13 },
    { a: 12, b: 13 },
    { a: 13, b: 14 },
    { a: 11, b: 15 },
    { a: 12, b: 15 },
    { a: 13, b: 16 },
    { a: 15, b: 16 },
    { a: 16, b: 17 },
    { a: 14, b: 18 },
    { a: 17, b: 18 },
    { a: 9, b: 19 },
    { a: 10, b: 20 },
    { a: 13, b: 21 },
    { a: 14, b: 22 },
    { a: 12, b: 23 },
    { a: 0, b: 5 },
    { a: 1, b: 7 },
    { a: 2, b: 17 },
    { a: 3, b: 16 },
  ]

  const sparks: Spark[] = [
    { x: 66, y: 12, delay: 0 },
    { x: 72, y: 34, delay: 0.7, gold: true },
    { x: 86, y: 42, delay: 1.5 },
    { x: 64, y: 50, delay: 2.1 },
    { x: 78, y: 54, delay: 2.7, gold: true },
    { x: 70, y: 68, delay: 3.3 },
    { x: 92, y: 56, delay: 1.0 },
    { x: 54, y: 18, delay: 3.9 },
    { x: 80, y: 18, delay: 0.35 },
    { x: 74, y: 46, delay: 1.8, gold: true },
    { x: 62, y: 58, delay: 2.9 },
    { x: 88, y: 60, delay: 2.2 },
  ]

  const particles: [number, number][] = [
    [60, 24],
    [76, 16],
    [90, 26],
    [68, 40],
    [84, 48],
    [58, 56],
    [76, 62],
    [94, 48],
    [70, 78],
    [82, 28],
    [54, 40],
    [96, 72],
  ]

  return { hexes, links, sparks, particles }
}

function hexPoints(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30)
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
  }).join(' ')
}
