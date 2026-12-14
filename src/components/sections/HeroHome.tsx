import { useEffect, useRef } from 'react'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { motion, useReducedMotion } from 'motion/react'
import { useLanguage } from '../../contexts/LanguageContext'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { HeroBackground } from './HeroBackground'
import { OptimizedImage } from '../OptimizedImage'
import { BRAND_MASCOT_PATH } from '../../constants/brand'
import { ensureGsapPlugins, gsap, shouldSimplifyMotion } from '../../lib/animation'

function SloganWords({ text }: { text: string }) {
  const words = text.trim().split(/\s+/)
  return (
    <span className="inline">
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

    const showAll = () => {
      gsap.set(root.querySelectorAll('.hero-anim, .hero-slogan-word'), {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'none',
        clearProps: 'filter',
      })
    }

    if (shouldSimplifyMotion()) {
      showAll()
      return
    }

    ensureGsapPlugins()
    const ctx = gsap.context(() => {
      const words = root.querySelectorAll('.hero-slogan-word')
      gsap.set(words, { opacity: 0, y: 14 })
      gsap.set('.hero-anim-badge, .hero-anim-mascot', { opacity: 0, y: 14 })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: showAll,
      })

      tl.to('.hero-anim-badge', { opacity: 1, y: 0, duration: 0.35 }, 0.04)
        .to(words, { opacity: 1, y: 0, duration: 0.48, stagger: 0.07 }, 0.1)
        .to('.hero-anim-mascot', { opacity: 1, y: 0, duration: 0.5 }, 0.22)
    }, root)

    return () => ctx.revert()
  }, [language, t])

  return (
    <HeroBackground variant="default" tone="dark" fillViewport>
      <div
        ref={rootRef}
        className="grid w-full items-center gap-8 sm:gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8 xl:gap-12"
      >
        <div className="relative z-10 text-center lg:text-left">
          <div className="hero-anim hero-anim-badge mb-3 flex justify-center sm:mb-4 lg:justify-start">
            <Badge
              variant="accent"
              className="border border-accent-400/50 bg-accent-400/15 px-3 py-1.5 text-[11px] tracking-wide text-accent-300 shadow-none hover:shadow-none sm:text-xs"
            >
              {language === 'fr' ? 'KOBE Corporation · depuis 2025' : 'KOBE Corporation · since 2025'}
            </Badge>
          </div>

          <h1 className="hero-title mb-4 font-display text-[1.85rem] font-semibold leading-[1.12] tracking-tight text-[#F3F6FA] sm:mb-5 sm:text-[2.55rem] md:text-5xl lg:text-[3.1rem] xl:text-[3.5rem]">
            <SloganWords text={t('home.hero.title')} />
          </h1>

          <p className="hero-anim hero-anim-subtitle mx-auto mb-3 max-w-xl text-[0.95rem] leading-relaxed text-[#E8EEF6] sm:mb-3 sm:text-base md:text-lg lg:mx-0">
            {t('home.hero.subtitle')}
          </p>

          <p className="hero-anim hero-anim-description mx-auto mb-6 max-w-xl text-sm leading-relaxed text-[#C5D0DE] sm:mb-8 sm:text-sm md:text-base lg:mx-0">
            {t('home.hero.description')}
          </p>

          <div className="hero-anim hero-anim-ctas flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <motion.div
              className="w-full sm:w-auto"
              whileHover={motionSafe ? { y: -2 } : undefined}
              whileTap={motionSafe ? { scale: 0.98 } : undefined}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            >
              <Button
                to="/services"
                variant="primary"
                size="md"
                className="btn-premium hero-cta-primary w-full justify-center sm:w-auto sm:!px-8 sm:!py-4 sm:!text-base"
                icon={<ArrowRightIcon className="h-4 w-4 sm:h-5 sm:w-5" />}
                iconPosition="right"
              >
                {t('home.hero.cta1')}
              </Button>
            </motion.div>
            <motion.div
              className="w-full sm:w-auto"
              whileHover={motionSafe ? { y: -2 } : undefined}
              whileTap={motionSafe ? { scale: 0.98 } : undefined}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            >
              <Button
                to="/contact"
                variant="secondary"
                size="md"
                className="hero-cta-secondary w-full justify-center !border-white/35 !bg-white/12 !text-[#F3F6FA] hover:!border-brand-400/70 hover:!bg-white/18 sm:w-auto sm:!px-8 sm:!py-4 sm:!text-base"
              >
                {t('home.hero.cta2')}
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="hero-anim hero-anim-mascot flex justify-center lg:justify-end">
          <div className="hero-mascot-float relative flex justify-center">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.38),rgba(253,192,2,0.1)_42%,transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <OptimizedImage
              src={BRAND_MASCOT_PATH}
              alt={
                language === 'fr'
                  ? 'Mascotte abeille Kobee — KOBE Corporation'
                  : 'Kobee bee mascot — KOBE Corporation'
              }
              width={420}
              height={450}
              priority="high"
              className="relative h-auto w-[min(72vw,220px)] object-contain object-bottom drop-shadow-[0_22px_44px_rgba(0,113,252,0.38)] sm:w-[260px] md:w-[320px] lg:w-[380px] xl:w-[420px]"
            />
          </div>
        </div>
      </div>
    </HeroBackground>
  )
}

export default HeroHome
