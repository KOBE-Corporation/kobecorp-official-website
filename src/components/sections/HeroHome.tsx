import { useEffect, useRef } from 'react'
import { ArrowRightIcon, PlayCircleIcon } from '@heroicons/react/24/outline'
import { motion, useReducedMotion } from 'motion/react'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button } from '../ui/Button'
import { HeroBackground } from './HeroBackground'
import { OptimizedImage } from '../OptimizedImage'
import { BRAND_MASCOT_PATH } from '../../constants/brand'
import { ensureGsapPlugins, gsap, shouldSimplifyMotion } from '../../lib/animation'

function SloganWords({ text, className = '' }: { text: string; className?: string }) {
  const words = text.trim().split(/\s+/)
  return (
    <span className={`inline ${className}`}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="hero-slogan-word inline-block">
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  )
}

function HeroHome() {
  const { language, t } = useLanguage()
  const rootRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const motionSafe = !reduceMotion && !(typeof window !== 'undefined' && shouldSimplifyMotion())

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reveal = () => {
      gsap.set(
        root.querySelectorAll(
          '.hero-slogan-word, .hero-anim-eyebrow, .hero-anim-badge, .hero-anim-mascot, .hero-anim-sub, .hero-anim-cta',
        ),
        {
          opacity: 1,
          clearProps: 'transform,filter',
        },
      )
    }

    if (shouldSimplifyMotion()) {
      reveal()
      return
    }

    ensureGsapPlugins()
    const ctx = gsap.context(() => {
      const eyebrow = root.querySelector('.hero-anim-eyebrow')
      const title = root.querySelector('.hero-title')
      const sub = root.querySelector('.hero-anim-sub')
      const cta = root.querySelector('.hero-anim-cta')
      const mascot = root.querySelector('.hero-anim-mascot')

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: reveal,
      })

      if (eyebrow) tl.fromTo(eyebrow, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, 0)
      if (title) tl.fromTo(title, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55 }, 0.08)
      if (sub) tl.fromTo(sub, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45 }, 0.22)
      if (cta) tl.fromTo(cta, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, 0.32)
      if (mascot) tl.fromTo(mascot, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.65 }, 0.15)
      gsap.set(root.querySelectorAll('.hero-slogan-word'), { opacity: 1 })
    }, root)

    const safety = window.setTimeout(reveal, 1800)
    return () => {
      window.clearTimeout(safety)
      ctx.revert()
      reveal()
    }
  }, [language, t])

  return (
    <HeroBackground variant="default" tone="dark" fillViewport omitBackground>
      <div
        ref={rootRef}
        className="grid w-full items-center gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8 xl:gap-12"
      >
        <div className="relative z-10 text-center lg:pr-2 lg:text-left">
          <div className="hero-anim-eyebrow mb-4 flex items-center justify-center gap-3 sm:mb-5 lg:justify-start">
            <span className="hidden h-px w-8 bg-accent-400 sm:block" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-400 sm:text-xs">
              {t('home.hero.eyebrow')}
            </p>
          </div>

          <h1 className="hero-title mb-4 text-balance font-display text-[1.7rem] font-semibold leading-[1.1] tracking-tight text-[#F3F6FA] sm:mb-5 sm:text-[2.75rem] md:text-5xl lg:text-[3.2rem] xl:text-[3.6rem]">
            <SloganWords text={t('home.hero.title')} />
            <br className="hidden sm:block" />
            <span className="sm:ml-0"> </span>
            <SloganWords text={t('home.hero.titleAccent')} className="text-accent-400" />
          </h1>

          <p className="hero-anim-sub mx-auto mb-7 max-w-xl text-[0.95rem] leading-relaxed text-[#E8EEF6] sm:mb-9 sm:text-base md:text-lg lg:mx-0">
            {t('home.hero.subtitle')}
          </p>

          <div className="hero-anim-cta flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <motion.div
              className="w-full sm:w-auto"
              whileHover={motionSafe ? { y: -2 } : undefined}
              whileTap={motionSafe ? { scale: 0.98 } : undefined}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            >
              <Button
                to="/contact"
                variant="primary"
                size="md"
                className="btn-premium hero-cta-primary w-full justify-center !border-0 !bg-accent-400 !text-ink shadow-[0_14px_36px_-12px_rgba(253,192,2,0.65)] hover:!bg-[#FDCF02] hover:!shadow-[0_18px_40px_-12px_rgba(253,192,2,0.75)] sm:w-auto sm:!px-8 sm:!py-4 sm:!text-base"
                icon={<ArrowRightIcon className="h-4 w-4 sm:h-5 sm:w-5" />}
                iconPosition="right"
              >
                {t('nav.startProject')}
              </Button>
            </motion.div>
            <motion.div
              className="w-full sm:w-auto"
              whileHover={motionSafe ? { y: -2 } : undefined}
              whileTap={motionSafe ? { scale: 0.98 } : undefined}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            >
              <Button
                to="/services"
                variant="outline"
                size="md"
                className="hero-cta-secondary w-full justify-center !border-brand-400/70 !bg-transparent !text-[#F3F6FA] hover:!border-brand-300 hover:!bg-brand-500/15 sm:w-auto sm:!px-8 sm:!py-4 sm:!text-base"
                icon={<PlayCircleIcon className="h-5 w-5 text-brand-300" />}
                iconPosition="left"
              >
                {t('home.hero.cta2')}
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="hero-anim-mascot relative z-10 flex justify-center lg:justify-end">
          <div className="hero-mascot-float relative flex max-w-full justify-center">
            <div
              className="pointer-events-none absolute left-1/2 top-[52%] h-[105%] w-[105%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.5),rgba(31,195,251,0.18)_42%,transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -inset-x-8 bottom-0 h-14 rounded-[100%] bg-black/40 blur-2xl md:h-16"
              aria-hidden="true"
            />
            <OptimizedImage
              src={BRAND_MASCOT_PATH}
              alt={
                language === 'fr'
                  ? 'Mascotte abeille Kobee — KOBE Corporation'
                  : 'Kobee bee mascot — KOBE Corporation'
              }
              width={520}
              height={560}
              priority="high"
              skipDerivedFormats
              className="relative h-auto w-[min(68vw,210px)] object-contain object-bottom drop-shadow-[0_28px_56px_rgba(0,113,252,0.48)] sm:w-[300px] md:w-[380px] lg:w-[440px] xl:w-[500px]"
            />
          </div>
        </div>
      </div>
    </HeroBackground>
  )
}

export default HeroHome
