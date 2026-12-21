import { useEffect, useRef, useState } from 'react'
import { shouldSimplifyMotion } from '../../lib/animation'

const COUNT_UP_MS = 1400

/** Anime la partie numérique d’une valeur (« +20 », « 98% ») à son entrée dans la vue. */
export function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\D*)(\d+)(\D*)$/)
  const target = match ? Number(match[2]) : 0
  const ref = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(target)

  useEffect(() => {
    const el = ref.current
    if (!match || !el || shouldSimplifyMotion()) return

    setCurrent(0)
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / COUNT_UP_MS)
          setCurrent(Math.round(target * (1 - Math.pow(1 - p, 3))))
          if (p < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  if (!match) return <>{value}</>
  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {match[1]}
        {current}
        {match[3]}
      </span>
    </span>
  )
}
