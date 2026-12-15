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
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (shouldSimplifyMotion() || paused) return
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % PRINCIPLE_KEYS.length)
    }, AUTO_MS)
    return () => window.clearInterval(id)
  }, [paused])

  const current = PRINCIPLE_KEYS[active]
  const CurrentIcon = current.icon

  return (
    <section
      id="principles"
      ref={elementRef}
      className="section-band section-band-frost relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(0,113,252,0.1),transparent_45%),radial-gradient(ellipse_at_100%_80%,rgba(253,192,2,0.08),transparent_40%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div
          className={`mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
              {t('home.principles.eyebrow')}
            </p>
            <h2 className="mt-3 font-display text-3xl text-ink md:text-5xl">
              {t('home.principles.title')}
            </h2>
            <p className="mt-4 text-base text-neutral-600 md:text-lg">
              {t('home.principles.subtitle')}
            </p>
          </div>
          <p className="font-display text-sm text-neutral-400">
            {String(active + 1).padStart(2, '0')}
            <span className="mx-1 text-neutral-300">/</span>
            {String(PRINCIPLE_KEYS.length).padStart(2, '0')}
          </p>
        </div>

        {/* Stepper horizontal */}
        <div
          className={`mb-8 grid grid-cols-2 gap-3 md:mb-10 md:grid-cols-4 transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {PRINCIPLE_KEYS.map((item, index) => {
            const Icon = item.icon
            const isActive = active === index
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActive(index)}
                className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 md:p-5 ${
                  isActive
                    ? 'border-brand-300 bg-white shadow-[0_20px_50px_-28px_rgba(0,113,252,0.45)]'
                    : 'border-brand-100/70 bg-white/60 hover:border-brand-200 hover:bg-white'
                }`}
              >
                {isActive && (
                  <span
                    key={`${item.key}-${paused}`}
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-brand-500 to-accent-400"
                    style={{
                      animation: paused
                        ? 'none'
                        : `voices-progress ${AUTO_MS}ms linear forwards`,
                      width: paused ? '100%' : undefined,
                    }}
                    aria-hidden="true"
                  />
                )}
                <span className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                        : 'bg-brand-50 text-brand-600 group-hover:bg-brand-100'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`font-display text-xs font-semibold tracking-[0.15em] ${
                      isActive ? 'text-brand-500' : 'text-neutral-300'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </span>
                <span
                  className={`block font-display text-sm md:text-base ${
                    isActive ? 'text-ink' : 'text-neutral-600'
                  }`}
                >
                  {t(`home.principles.items.${item.key}.title`)}
                </span>
              </button>
            )
          })}
        </div>

        {/* Panneau détail immersif */}
        <div
          className={`relative overflow-hidden rounded-[2rem] border border-brand-100 bg-white shadow-[0_30px_70px_-40px_rgba(0,113,252,0.35)] transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="grid lg:grid-cols-12">
            <div className="relative flex min-h-[240px] items-end overflow-hidden bg-[#050914] p-8 md:min-h-[280px] md:p-10 lg:col-span-5 lg:min-h-full">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(0,113,252,0.28),transparent_55%),radial-gradient(ellipse_at_90%_10%,rgba(253,192,2,0.1),transparent_40%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-16 left-8 h-24 w-24 rotate-12 rounded-3xl border border-brand-400/20"
                aria-hidden="true"
              />

              <div key={current.key} className="relative z-10 animate-fadeInUp">
                <CurrentIcon className="mb-6 h-12 w-12 text-brand-400" />
                <p className="font-display text-6xl leading-none text-white md:text-7xl">
                  {String(active + 1).padStart(2, '0')}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12 lg:col-span-7 lg:p-14">
              <div key={`copy-${current.key}`} className="animate-fadeInUp">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
                  {language === 'fr' ? 'Principe' : 'Principle'}{' '}
                  {String(active + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 font-display text-3xl text-ink md:text-4xl">
                  {t(`home.principles.items.${current.key}.title`)}
                </h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">
                  {t(`home.principles.items.${current.key}.text`)}
                </p>
              </div>

              <div className="mt-10 flex gap-2">
                {PRINCIPLE_KEYS.map((item, index) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActive(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active === index ? 'w-8 bg-brand-500' : 'w-2 bg-brand-200 hover:bg-brand-300'
                    }`}
                    aria-label={`${t(`home.principles.items.${item.key}.title`)}`}
                    aria-current={active === index}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BuildPrinciples
