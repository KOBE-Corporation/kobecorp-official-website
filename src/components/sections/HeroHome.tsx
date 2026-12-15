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

    const reveal = () => {
      gsap.set(root.querySelectorAll('.hero-slogan-word, .hero-anim-badge, .hero-anim-mascot'), {
        opacity: 1,
        clearProps: 'transform,filter',
      })
    }

    if (shouldSimplifyMotion()) {
      reveal()
      return
    }

    ensureGsapPlugins()
    const ctx = gsap.context(() => {
      const badge = root.querySelector('.hero-anim-badge')
      const title = root.querySelector('.hero-title')
      const mascot = root.querySelector('.hero-anim-mascot')

      // Pas de stagger mot-à-mot : évite les opacités partielles / fantômes
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: reveal,
      })

      if (badge) tl.fromTo(badge, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0)
      if (title) tl.fromTo(title, { opacity: 0 }, { opacity: 1, duration: 0.45 }, 0.08)
      if (mascot) tl.fromTo(mascot, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.12)
      gsap.set(root.querySelectorAll('.hero-slogan-word'), { opacity: 1 })
    }, root)

    const safety = window.setTimeout(reveal, 1600)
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
        className="grid w-full items-center gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6 xl:gap-10"
      >
        <div className="relative z-10 text-center lg:pr-4 lg:text-left">
          <div className="hero-anim-badge mb-2.5 flex justify-center sm:mb-4 lg:justify-start">
            <Badge
              variant="accent"
              className="border border-accent-400/55 bg-accent-400/15 px-3 py-1.5 text-[11px] tracking-wide !text-black shadow-none hover:shadow-none sm:text-xs"
            >
              {language === 'fr' ? 'KOBE Corporation · depuis 2025' : 'KOBE Corporation · since 2025'}
            </Badge>
          </div>

          <h1 className="hero-title mb-3 font-display text-[1.75rem] font-semibold leading-[1.1] tracking-tight text-[#F3F6FA] sm:mb-5 sm:text-[2.6rem] md:text-5xl lg:text-[3.15rem] xl:text-[3.55rem]">
            <SloganWords text={t('home.hero.title')} />
          </h1>

          <p className="mx-auto mb-2 max-w-xl text-[0.95rem] leading-relaxed text-[#E8EEF6] sm:mb-3 sm:text-base md:text-lg lg:mx-0">
            {t('home.hero.subtitle')}
          </p>

          <p className="mx-auto mb-5 max-w-xl text-sm leading-relaxed text-[#D0DAE6] sm:mb-8 md:text-base lg:mx-0">
            {t('home.hero.description')}
          </p>

          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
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
                variant="outline"
                size="md"
                className="hero-cta-secondary w-full justify-center !border-white/45 !bg-white/10 !text-[#F3F6FA] hover:!border-brand-400/70 hover:!bg-white/16 sm:w-auto sm:!px-8 sm:!py-4 sm:!text-base"
              >
                {t('home.hero.cta2')}
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="hero-anim-mascot relative z-10 flex justify-center lg:justify-end">
          <div className="hero-mascot-float relative flex max-w-full justify-center">
            <div
              className="pointer-events-none absolute left-1/2 top-[48%] h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.42),rgba(253,192,2,0.12)_40%,transparent_68%)] blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -inset-x-6 bottom-2 h-10 rounded-[100%] bg-black/35 blur-xl md:h-12"
              aria-hidden="true"
            />
            <OptimizedImage
              src={BRAND_MASCOT_PATH}
              alt={
                language === 'fr'
                  ? 'Mascotte abeille Kobee — KOBE Corporation'
                  : 'Kobee bee mascot — KOBE Corporation'
              }
              width={440}
              height={470}
              priority="high"
              className="relative h-auto w-[min(70vw,200px)] object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,113,252,0.42)] sm:w-[260px] md:w-[340px] lg:w-[400px] xl:w-[440px]"
            />
          </div>
        </div>
      </div>
    </HeroBackground>
  )
}

export default HeroHome
