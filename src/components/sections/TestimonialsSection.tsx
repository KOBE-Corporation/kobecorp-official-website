import { useEffect, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, UserIcon } from '@heroicons/react/24/outline'
import { StarIcon } from '@heroicons/react/24/solid'
import { useLanguage } from '../../contexts/LanguageContext'
import { testimonials } from '../../data/testimonials'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { shouldSimplifyMotion } from '../../lib/animation'
import { HexField } from './HexField'

const AUTO_MS = 6000

function TestimonialsSection() {
  const { language, t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.12 })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (shouldSimplifyMotion() || paused) return
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length)
    }, AUTO_MS)
    return () => window.clearInterval(id)
  }, [paused])

  const current = testimonials[active]
  const prev = () => setActive((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((i) => (i + 1) % testimonials.length)

  return (
    <section
      id="voices"
      ref={elementRef}
      className="section-band section-band-night relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
        <HexField density="lite" idPrefix="voices-hex" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(0,113,252,0.22),transparent_50%),radial-gradient(ellipse_at_85%_100%,rgba(253,192,2,0.1),transparent_40%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div
          className={`mb-12 text-center transition-all duration-700 md:mb-16 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-400">
            {t('home.testimonials.eyebrow')}
          </p>
          <h2 className="mt-3 font-display text-3xl text-white md:text-5xl">
            {t('home.testimonials.title')}
          </h2>
        </div>

        <div
          className={`relative transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md md:p-12 lg:p-14">
            <div
              className="pointer-events-none absolute -left-4 -top-8 font-display text-[10rem] leading-none text-brand-500/15 md:text-[14rem]"
              aria-hidden="true"
            >
              “
            </div>

            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <div className="flex gap-1 text-accent-400">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5" />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-brand-400/40 hover:bg-white/10 hover:text-white"
                  aria-label={language === 'fr' ? 'Témoignage précédent' : 'Previous testimonial'}
                >
                  <ChevronLeftIcon className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-brand-400/40 hover:bg-white/10 hover:text-white"
                  aria-label={language === 'fr' ? 'Témoignage suivant' : 'Next testimonial'}
                >
                  <ChevronRightIcon className="h-5 w-5" />
                </button>
              </div>
            </div>

            <blockquote
              key={current.id}
              className="relative mt-8 max-w-4xl font-display text-2xl leading-snug text-white animate-fadeInUp md:text-3xl lg:text-4xl lg:leading-tight"
            >
              {language === 'fr' ? current.content : current.contentEn}
            </blockquote>

            <div className="relative mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-500/30">
                  <UserIcon className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-display text-lg text-white">{current.name}</p>
                  <p className="text-sm text-white/55">
                    {language === 'fr' ? current.role : current.roleEn}
                    <span className="mx-1.5 text-accent-400/80">·</span>
                    {current.company}
                  </p>
                </div>
              </div>

              {/* Barre de progression auto */}
              <div className="h-1 w-full max-w-[12rem] overflow-hidden rounded-full bg-white/10 sm:ml-auto">
                <div
                  key={`${current.id}-${paused}`}
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-400"
                  style={{
                    animation: paused
                      ? 'none'
                      : `voices-progress ${AUTO_MS}ms linear forwards`,
                    width: paused ? '100%' : undefined,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Sélecteur avatars */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:gap-4">
            {testimonials.map((item, index) => {
              const isActive = active === index
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`group flex min-w-[140px] items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all duration-300 md:min-w-[160px] ${
                    isActive
                      ? 'border-brand-400/50 bg-brand-500/15 shadow-[0_0_32px_-12px_rgba(0,113,252,0.55)]'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]'
                  }`}
                  aria-pressed={isActive}
                  aria-label={item.name}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? 'bg-brand-500 text-white'
                        : 'bg-white/10 text-white/70 group-hover:text-white'
                    }`}
                  >
                    <UserIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-white">
                      {item.name}
                    </span>
                    <span className="block truncate text-xs text-white/45">{item.company}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
