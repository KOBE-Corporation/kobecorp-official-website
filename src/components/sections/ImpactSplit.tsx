import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { shouldSimplifyMotion } from '../../lib/animation'
import {
  ArrowRightIcon,
  GlobeAltIcon,
  RocketLaunchIcon,
  SparklesIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { HexField } from './HexField'
import { OptimizedImage } from '../OptimizedImage'
import { BRAND_SYMBOL_512_PATH } from '../../constants/brand'

const METRICS = [
  { key: 'talents' as const, Icon: UserGroupIcon },
  { key: 'projects' as const, Icon: RocketLaunchIcon },
  { key: 'continent' as const, Icon: GlobeAltIcon },
  { key: 'legacy' as const, Icon: SparklesIcon },
]

const COUNT_UP_MS = 1400

/** Anime la partie numérique d’une valeur (« +20 ») à son entrée dans la vue. */
function CountUp({ value }: { value: string }) {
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

function ImpactVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-3xl items-center justify-center py-2">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(320px,70vw)] w-[min(320px,70vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.2),rgba(253,192,2,0.1)_45%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />
      <OptimizedImage
        src={BRAND_SYMBOL_512_PATH}
        alt="Logo KOBE Corporation"
        width={512}
        height={512}
        className="relative z-10 h-[min(220px,48vw)] w-auto max-w-full drop-shadow-[0_18px_40px_rgba(0,113,252,0.28)] sm:h-[min(245px,42vw)]"
      />
    </div>
  )
}

function ImpactSplit() {
  const { language, t } = useLanguage()
  const { elementRef } = useScrollAnimation({ threshold: 0.12 })
  const lp = useLocalizedPath()

  return (
    <section
      id="impact"
      ref={elementRef}
      className="relative overflow-hidden bg-[#F7FAFF]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden="true">
        <HexField density="lite" idPrefix="impact-hex" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,rgba(0,113,252,0.1),transparent_42%),radial-gradient(ellipse_at_90%_85%,rgba(253,192,2,0.12),transparent_40%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full border border-accent-400/25"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 md:py-28 lg:px-8">
        <div
          data-home-header
          className="mx-auto max-w-3xl"
        >
          <div className="mb-4 flex flex-col items-center gap-2">
            <span className="h-px w-10 bg-accent-400" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-400">
              {t('home.impact.eyebrow')}
            </p>
          </div>

          <h2 className="text-balance font-display text-[1.75rem] leading-tight text-ink sm:text-3xl md:text-4xl lg:text-5xl">
            {t('home.impact.titleBefore')}{' '}
            <span className="bg-gradient-to-r from-accent-400 to-[#E8A800] bg-clip-text text-transparent">
              {t('home.impact.titleAccent1')}
            </span>{' '}
            {t('home.impact.titleMid')}{' '}
            <span className="bg-gradient-to-r from-accent-400 to-[#E8A800] bg-clip-text text-transparent">
              {t('home.impact.titleAccent2')}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
            {t('home.impact.text')}
          </p>
        </div>

        <div
          className="relative mx-auto mt-10 max-w-5xl md:mt-20"
        >
          <div
            className="pointer-events-none absolute left-[12%] right-[12%] top-[1.65rem] hidden h-px bg-gradient-to-r from-transparent via-accent-400/70 to-transparent md:block"
            aria-hidden="true"
          />

          <ul data-stagger className="grid grid-cols-2 gap-6 sm:gap-10 md:grid-cols-4 md:gap-4">
            {METRICS.map(({ key, Icon }) => (
              <li
                key={key}
                className="relative flex flex-col items-center text-center"
              >
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-accent-400/70 bg-white text-ink shadow-[0_8px_24px_-12px_rgba(253,192,2,0.55)]">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <p className="mt-5 font-display text-3xl font-semibold text-ink md:text-4xl">
                  <CountUp value={t(`home.impact.items.${key}.value`)} />
                </p>
                <p className="mt-2 text-sm font-medium text-neutral-600 md:text-[0.95rem]">
                  {t(`home.impact.items.${key}.label`)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Visuel de poids avant le CTA */}
        <div
          className="mx-auto mt-10 max-w-3xl md:mt-16"
        >
          <div data-parallax="-8">
            <ImpactVisual />
          </div>
        </div>

        <div data-home-header className="mt-10 md:mt-12">
          <NavLink
            to={lp('/about')}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent-400 bg-transparent px-7 py-3 text-sm font-semibold text-accent-400 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-400/10 sm:w-auto"
          >
            {language === 'fr' ? 'Découvrir notre impact' : 'Discover our impact'}
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </NavLink>
        </div>
      </div>
    </section>
  )
}

export default ImpactSplit
