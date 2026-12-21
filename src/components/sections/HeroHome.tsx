import { useEffect, useRef } from 'react'
import { ArrowRightIcon, PlayCircleIcon } from '@heroicons/react/24/outline'
import { motion, useReducedMotion } from 'motion/react'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button } from '../ui/Button'
import { HeroBackground } from './HeroBackground'
import { HeroMascot } from './HeroMascot'
import { ensureGsapPlugins, gsap, shouldSimplifyMotion } from '../../lib/animation'
import { onBootSplashDone } from '../../utils/bootSplash'
import { scrollToSection } from '../../utils/scrollToSection'

/** L'intro immersive (header + fond + hero) ne se joue qu'au premier affichage de la session. */
let immersiveIntroPlayed = false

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

    const immersive = !immersiveIntroPlayed
    const headerParts = immersive ? Array.from(document.querySelectorAll('header > *')) : []
    const hexField = immersive ? document.querySelector<HTMLElement>('#night-band .hero-hex-field') : null
    const scrollCue = document.querySelector<HTMLElement>('#hero .hero-anim-cue')

    const animated = [
      ...root.querySelectorAll(
        '.hero-slogan-word, .hero-anim-eyebrow, .hero-anim-eyebrow-line, .hero-anim-mascot, .hero-anim-glow, .hero-anim-sub, .hero-anim-cta > *',
      ),
      ...headerParts,
      hexField,
      scrollCue,
    ].filter(Boolean) as Element[]

    const reveal = () => {
      gsap.set(animated, { clearProps: 'opacity,transform,filter' })
    }

    if (shouldSimplifyMotion()) {
      immersiveIntroPlayed = true
      reveal()
      return
    }

    ensureGsapPlugins()
    let tl: gsap.core.Timeline | null = null
    const ctx = gsap.context(() => {
      const q = (selector: string) => root.querySelector(selector)
      const words = root.querySelectorAll('.hero-slogan-word')
      const ctas = root.querySelectorAll('.hero-anim-cta > *')

      // Les états de départ sont appliqués tout de suite (sous le splash), la lecture attend sa sortie
      tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' }, onComplete: reveal })

      if (hexField) {
        tl.fromTo(hexField, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' }, 0)
      }
      if (headerParts.length > 0) {
        tl.fromTo(headerParts, { opacity: 0, y: -28 }, { opacity: 1, y: 0, duration: 0.8 }, 0.05)
      }
      tl.fromTo(
        q('.hero-anim-eyebrow-line'),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.7, ease: 'expo.out' },
        0.15,
      )
        .fromTo(
          q('.hero-anim-eyebrow'),
          { opacity: 0, y: 14, filter: 'blur(6px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6 },
          0.15,
        )
        .fromTo(
          words,
          { opacity: 0, y: 40, rotateX: -55, filter: 'blur(10px)', transformPerspective: 600 },
          { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)', duration: 0.85, stagger: 0.07 },
          0.3,
        )
        .fromTo(
          q('.hero-anim-mascot'),
          { opacity: 0, y: 90, scale: 0.82, rotate: -8 },
          { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 1.25, ease: 'back.out(1.5)' },
          0.35,
        )
        .fromTo(
          q('.hero-anim-glow'),
          { opacity: 0, scale: 0.55 },
          { opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' },
          0.45,
        )
        .fromTo(
          q('.hero-anim-sub'),
          { opacity: 0, y: 22, filter: 'blur(6px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.75 },
          0.8,
        )
        .fromTo(
          ctas,
          { opacity: 0, y: 22, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: 'back.out(2)' },
          1,
        )
      if (scrollCue) {
        tl.fromTo(scrollCue, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.8 }, 1.35)
      }

      if (!immersive) tl.timeScale(1.6)
    }, root)

    const play = () => {
      immersiveIntroPlayed = true
      tl?.play()
    }
    const unsubscribe = onBootSplashDone(play)
    const safety = window.setTimeout(play, 16000)

    return () => {
      unsubscribe()
      window.clearTimeout(safety)
      ctx.revert()
      reveal()
    }
  }, [language, t])

  return (
    <HeroBackground
      variant="default"
      tone="dark"
      fillViewport
      omitBackground
      footer={
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 hidden justify-center md:flex lg:bottom-4">
          <button
            type="button"
            onClick={() => scrollToSection('mission')}
            className="hero-anim-cue group pointer-events-auto flex flex-col items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60"
            aria-label={language === 'fr' ? 'Faire défiler vers la section suivante' : 'Scroll to the next section'}
          >
            <span className="hero-scroll-mouse" aria-hidden="true">
              <span className="hero-scroll-dot" />
            </span>
            {language === 'fr' ? 'Défiler' : 'Scroll'}
          </button>
        </div>
      }
    >
      <div
        ref={rootRef}
        className="grid w-full items-center gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8 xl:gap-12"
      >
        <div className="relative z-10 text-center lg:pr-2 lg:text-left">
          <div className="hero-anim-eyebrow mb-4 flex items-center justify-center gap-3 sm:mb-5 lg:justify-start">
            <span
              className="hero-anim-eyebrow-line hidden h-px w-8 origin-left bg-accent-400 sm:block"
              aria-hidden="true"
            />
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
              className="hero-anim-glow pointer-events-none absolute inset-x-[-2.5%] bottom-[-4.5%] top-[-0.5%] rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.5),rgba(31,195,251,0.18)_42%,transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -inset-x-8 bottom-0 h-14 rounded-[100%] bg-black/40 blur-2xl md:h-16"
              aria-hidden="true"
            />
            <HeroMascot
              alt={
                language === 'fr'
                  ? 'Mascotte abeille Kobee — KOBE Corporation'
                  : 'Kobee bee mascot — KOBE Corporation'
              }
            />
          </div>
        </div>
      </div>
    </HeroBackground>
  )
}

export default HeroHome
