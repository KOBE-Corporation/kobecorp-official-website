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
        <span key={`${word}-${i}`} className="hero-slogan-word inline-block will-change-transform">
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
  const simplify = reduceMotion || (typeof window !== 'undefined' && shouldSimplifyMotion())

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    if (shouldSimplifyMotion()) {
      gsap.set(root.querySelectorAll('.hero-anim'), { clearProps: 'all', opacity: 1, y: 0, scale: 1, filter: 'none' })
      gsap.set(root.querySelectorAll('.hero-slogan-word'), {
        clearProps: 'all',
        opacity: 1,
        y: 0,
        filter: 'none',
      })
      return
    }

    ensureGsapPlugins()
    const ctx = gsap.context(() => {
      const words = root.querySelectorAll('.hero-slogan-word')
      gsap.set(words, { opacity: 0, y: 22, filter: 'blur(5px)' })
      gsap.set(root.querySelectorAll('.hero-anim'), { opacity: 0, y: 18 })
      gsap.set('.hero-anim-mascot', { scale: 0.96 })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.to('.hero-anim-badge', { opacity: 1, y: 0, duration: 0.45 }, 0.08)
        .to(
          words,
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.62,
            stagger: 0.09,
          },
          0.18,
        )
        .to('.hero-anim-mascot', { opacity: 1, y: 0, scale: 1, duration: 0.7 }, 0.28)
        .to('.hero-anim-subtitle', { opacity: 1, y: 0, duration: 0.5 }, 0.55)
        .to('.hero-anim-description', { opacity: 1, y: 0, duration: 0.5 }, 0.68)
        .to('.hero-anim-ctas', { opacity: 1, y: 0, duration: 0.5 }, 0.8)
    }, root)

    return () => ctx.revert()
  }, [language, t])

  const motionSafe = !simplify

  return (
    <HeroBackground variant="default" tone="dark" fillViewport>
      <div ref={rootRef} className="grid w-full items-center gap-5 sm:gap-6 md:gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
        <div className="text-center lg:text-left">
          <div className="hero-anim hero-anim-badge mb-2.5 flex justify-center sm:mb-4 lg:justify-start">
            <Badge
              variant="accent"
              className="border border-accent-400/35 bg-accent-400/10 px-3 py-1.5 text-[11px] tracking-wide text-accent-300 shadow-none hover:shadow-none sm:text-xs"
            >
              {language === 'fr' ? 'KOBE Corporation · depuis 2025' : 'KOBE Corporation · since 2025'}
            </Badge>
          </div>

          <h1 className="mb-3 font-display text-[1.9rem] font-semibold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_20px_rgba(5,9,20,0.7)] sm:mb-5 sm:text-[2.65rem] md:text-5xl lg:text-[3.05rem] xl:text-[3.45rem]">
            <SloganWords text={t('home.hero.title')} />
          </h1>

          <p className="hero-anim hero-anim-subtitle mx-auto mb-2 max-w-xl text-sm leading-relaxed text-white/88 sm:mb-3 sm:text-base md:text-lg lg:mx-0">
            {t('home.hero.subtitle')}
          </p>

          <p className="hero-anim hero-anim-description mx-auto mb-5 max-w-xl text-xs leading-relaxed text-white/72 sm:mb-7 sm:text-sm md:text-base lg:mx-0">
            {t('home.hero.description')}
          </p>

          <div className="hero-anim hero-anim-ctas flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start">
            <motion.div
              whileHover={motionSafe ? { y: -2 } : undefined}
              whileTap={motionSafe ? { scale: 0.98 } : undefined}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            >
              <Button
                to="/services"
                variant="primary"
                size="md"
                className="btn-premium hero-cta-primary sm:!px-8 sm:!py-4 sm:!text-base"
                icon={<ArrowRightIcon className="h-4 w-4 sm:h-5 sm:w-5" />}
                iconPosition="right"
              >
                {t('home.hero.cta1')}
              </Button>
            </motion.div>
            <motion.div
              whileHover={motionSafe ? { y: -2 } : undefined}
              whileTap={motionSafe ? { scale: 0.98 } : undefined}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            >
              <Button
                to="/contact"
                variant="secondary"
                size="md"
                className="hero-cta-secondary !border-white/25 !bg-white/10 hover:!border-brand-400/55 hover:!bg-white/16 focus-visible:!ring-2 focus-visible:!ring-brand-400/60 sm:!px-8 sm:!py-4 sm:!text-base"
              >
                {t('home.hero.cta2')}
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="hero-anim hero-anim-mascot flex justify-center lg:justify-end">
          <div className="hero-mascot-float relative">
            <div
              className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.32),rgba(253,192,2,0.08)_45%,transparent_72%)] blur-2xl md:inset-8"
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
              className="relative h-auto w-[min(100%,168px)] object-contain drop-shadow-[0_22px_44px_rgba(0,113,252,0.32)] sm:w-[240px] md:w-[300px] lg:w-[360px] xl:w-[400px]"
            />
          </div>
        </div>
      </div>
    </HeroBackground>
  )
}

export default HeroHome
