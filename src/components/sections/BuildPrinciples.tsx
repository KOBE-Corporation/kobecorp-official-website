import { useEffect, useState } from 'react'
import {
  ShieldCheckIcon,
  CubeTransparentIcon,
  RocketLaunchIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { shouldSimplifyMotion } from '../../lib/animation'

const PRINCIPLE_KEYS = [
  { key: 'clarity', icon: CubeTransparentIcon },
  { key: 'security', icon: ShieldCheckIcon },
  { key: 'ship', icon: RocketLaunchIcon },
  { key: 'partner', icon: UserGroupIcon },
] as const

const AUTO_MS = 5500

function BuildPrinciples() {
  const { language, t } = useLanguage()
  // triggerOnce: false — l’autoplay ne tourne que lorsque la section est à l’écran
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1, triggerOnce: false })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (shouldSimplifyMotion() || paused || !isVisible) return
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % PRINCIPLE_KEYS.length)
    }, AUTO_MS)
    return () => window.clearInterval(id)
  }, [paused, isVisible, active])

  const current = PRINCIPLE_KEYS[active]
  const CurrentIcon = current.icon
  const progress = ((active + 1) / PRINCIPLE_KEYS.length) * 100

  return (
    <section
      id="principles"
      ref={elementRef}
      className="section-band relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6 md:pb-28 md:pt-2 lg:px-8">
        <div data-home-header className="mx-auto mb-8 max-w-3xl text-center md:mb-16">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-accent-400">
            <span className="h-px w-8 bg-accent-400" aria-hidden="true" />
            {t('home.principles.eyebrow')}
          </p>
          <h2 className="mt-4 text-balance font-display text-[1.75rem] text-white sm:text-3xl md:text-5xl md:leading-tight">
            {language === 'fr' ? (
              <>
                Comment nous{' '}
                <span className="text-brand-400">construisons</span>
              </>
            ) : (
              <>
                How we <span className="text-brand-400">build</span>
              </>
            )}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
            {t('home.principles.subtitle')}
          </p>
        </div>

        {/* Stepper */}
        <div
          data-stagger
          className="mb-8 grid grid-cols-2 gap-3 md:mb-10 md:grid-cols-4 md:gap-4"
        >
          {PRINCIPLE_KEYS.map((item, index) => {
            const Icon = item.icon
            const isActive = active === index
            const isDone = index < active
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActive(index)}
                className={`principles-step group relative overflow-hidden rounded-2xl border px-3 py-4 text-left transition-all duration-300 sm:px-4 sm:py-5 md:px-5 md:py-6 ${
                  isActive
                    ? 'border-brand-400/55 bg-brand-500/10 shadow-[0_0_36px_-10px_rgba(0,113,252,0.55)]'
                    : isDone
                      ? 'border-brand-400/25 bg-white/[0.04]'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]'
                }`}
              >
                {isActive && (
                  <span
                    key={`${item.key}-${paused}`}
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-brand-400 via-cyan-300 to-accent-400"
                    style={{
                      animation: paused
                        ? 'none'
                        : `voices-progress ${AUTO_MS}ms linear forwards`,
                      width: paused ? '100%' : undefined,
                    }}
                    aria-hidden="true"
                  />
                )}

                <span className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center transition-all duration-300 ${
                      isActive ? 'text-brand-300' : isDone ? 'text-brand-400/80' : 'text-white/55'
                    }`}
                  >
                    <svg
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      viewBox="0 0 44 44"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M22 3 L39 13 L39 31 L22 41 L5 31 L5 13 Z"
                        className={
                          isActive
                            ? 'fill-brand-500/20 stroke-brand-300'
                            : isDone
                              ? 'fill-brand-500/10 stroke-brand-400/50'
                              : 'fill-white/[0.03] stroke-white/20'
                        }
                        strokeWidth={isActive ? 1.8 : 1.2}
                      />
                    </svg>
                    <Icon
                      className={`relative z-10 h-5 w-5 ${
                        isActive ? 'drop-shadow-[0_0_10px_rgba(31,195,251,0.7)]' : ''
                      }`}
                    />
                  </span>
                  <span
                    className={`font-display text-xs font-semibold tracking-[0.2em] ${
                      isActive ? 'text-brand-300' : 'text-white/30'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </span>

                <span
                  className={`block font-display text-sm leading-snug md:text-base ${
                    isActive ? 'text-white' : 'text-white/60 group-hover:text-white/85'
                  }`}
                >
                  {t(`home.principles.items.${item.key}.title`)}
                </span>
              </button>
            )
          })}
        </div>

        {/* Panneau détail */}
        <div
          data-home-panel
          className="principles-detail relative overflow-hidden rounded-[1.75rem] border border-brand-400/35 bg-[#07111f]/70 shadow-[0_0_0_1px_rgba(31,195,251,0.08),0_28px_80px_-28px_rgba(0,113,252,0.55)] backdrop-blur-md"
        >
          <div className="grid lg:grid-cols-12 lg:min-h-[420px]">
            <div className="relative flex min-h-[180px] items-end overflow-hidden p-5 sm:min-h-[220px] sm:p-8 md:min-h-[300px] md:p-10 lg:col-span-5 lg:min-h-full lg:p-12">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_80%,rgba(0,113,252,0.35),transparent_55%),radial-gradient(ellipse_at_90%_10%,rgba(253,192,2,0.14),transparent_40%)]"
                aria-hidden="true"
              />
              <div className="principles-scan pointer-events-none absolute inset-0" aria-hidden="true" />
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-20 left-10 h-20 w-20 rotate-12 border border-brand-400/25"
                style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                aria-hidden="true"
              />

              <div key={current.key} className="relative z-10 animate-fadeInUp">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-brand-400/40 bg-[#050914]/45 text-brand-300 backdrop-blur-sm">
                  <CurrentIcon className="h-7 w-7" />
                </div>
                <p className="font-display text-5xl leading-none text-white sm:text-7xl md:text-8xl">
                  {String(active + 1).padStart(2, '0')}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.28em] text-white/40">
                  {language === 'fr' ? 'Principe' : 'Principle'}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center border-t border-white/5 p-5 sm:p-8 md:p-12 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-14 xl:p-16">
              <div key={`copy-${current.key}`} className="animate-fadeInUp">
                <div className="flex items-center gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55 md:text-sm">
                    {language === 'fr' ? 'Principe' : 'Principle'}{' '}
                    <span className="text-brand-300">{String(active + 1).padStart(2, '0')}</span>
                    <span className="mx-2 text-white/25">/</span>
                    {String(PRINCIPLE_KEYS.length).padStart(2, '0')}
                  </p>
                  <div className="h-[3px] max-w-[10rem] flex-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-400 transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <h3 className="mt-5 text-balance font-display text-[1.65rem] text-white sm:text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-tight">
                  {t(`home.principles.items.${current.key}.title`)}
                </h3>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg lg:text-xl">
                  {t(`home.principles.items.${current.key}.text`)}
                </p>
              </div>

              <div className="mt-7 flex gap-1 sm:mt-10">
                {PRINCIPLE_KEYS.map((item, index) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActive(index)}
                    className="flex h-11 w-11 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
                    aria-label={t(`home.principles.items.${item.key}.title`)}
                    aria-current={active === index ? 'step' : undefined}
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        active === index
                          ? 'h-2 w-9 bg-brand-400 shadow-[0_0_12px_rgba(0,113,252,0.55)]'
                          : 'h-2 w-2 bg-white/20 group-hover:bg-white/40'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-10 bg-accent-400/50" />
          <svg className="h-4 w-4 text-accent-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2 L20 7 L20 17 L12 22 L4 17 L4 7 Z" />
          </svg>
          <span className="h-px w-10 bg-accent-400/50" />
        </div>
      </div>
    </section>
  )
}

export default BuildPrinciples
