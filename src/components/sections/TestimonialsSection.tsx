import { useEffect, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, UserIcon } from '@heroicons/react/24/outline'
import { StarIcon } from '@heroicons/react/24/solid'
import { useLanguage } from '../../contexts/LanguageContext'
import { testimonials } from '../../data/testimonials'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { shouldSimplifyMotion } from '../../lib/animation'

const AUTO_MS = 6000

function TestimonialsSection() {
  const { language, t } = useLanguage()
  // triggerOnce: false — l’autoplay ne tourne que lorsque la section est à l’écran
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.12, triggerOnce: false })
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const paused = hovered || !isVisible

  useEffect(() => {
    if (shouldSimplifyMotion() || paused) return
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length)
    }, AUTO_MS)
    return () => window.clearInterval(id)
  }, [paused, active])

  const current = testimonials[active]
  const prev = () => setActive((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((i) => (i + 1) % testimonials.length)

  return (
    <section
      id="voices"
      ref={elementRef}
      className="section-band relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 md:pb-12 md:pt-28 lg:px-8">
        <div data-home-header className="mb-8 text-center md:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-400 sm:tracking-[0.35em]">
            {t('home.testimonials.eyebrow')}
          </p>
          <h2 className="mt-3 text-balance font-display text-[1.75rem] text-white sm:text-3xl md:text-5xl">
            {t('home.testimonials.title')}
          </h2>
        </div>

        <div data-home-panel className="relative">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-8 md:p-12 lg:p-14">
            <div
              className="pointer-events-none absolute -left-2 -top-6 font-display text-[6.5rem] leading-none text-brand-500/15 sm:-left-4 sm:-top-8 sm:text-[10rem] md:text-[14rem]"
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
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-brand-400/40 hover:bg-white/10 hover:text-white"
                  aria-label={language === 'fr' ? 'Témoignage précédent' : 'Previous testimonial'}
                >
                  <ChevronLeftIcon className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-brand-400/40 hover:bg-white/10 hover:text-white"
                  aria-label={language === 'fr' ? 'Témoignage suivant' : 'Next testimonial'}
                >
                  <ChevronRightIcon className="h-5 w-5" />
                </button>
              </div>
            </div>

            <blockquote
              key={current.id}
              className="relative mt-6 max-w-4xl font-display text-[1.2rem] leading-snug text-white voices-quote-enter sm:mt-8 sm:text-2xl md:text-3xl lg:text-4xl lg:leading-tight"
            >
              {language === 'fr' ? current.content : current.contentEn}
            </blockquote>

            <div className="relative mt-7 flex flex-col gap-5 border-t border-white/10 pt-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pt-8">
              <div key={current.id} className="voices-quote-enter flex items-center gap-4 [animation-delay:90ms]">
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
          <div className="mt-6 flex flex-wrap justify-center gap-2.5 sm:mt-8 md:gap-4">
            {testimonials.map((item, index) => {
              const isActive = active === index
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`group flex min-w-[9.5rem] flex-1 items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all duration-300 sm:min-w-[140px] sm:flex-none md:min-w-[160px] ${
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
