import { useEffect, useRef } from 'react'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import {
  AcademicCapIcon,
  LightBulbIcon,
  RocketLaunchIcon,
} from '@heroicons/react/24/solid'
import { useLanguage } from '../../contexts/LanguageContext'
import { BRAND_MISSION_IMAGE_PATH } from '../../constants/brand'
import { OptimizedImage } from '../OptimizedImage'
import { Button } from '../ui/Button'
import { ensureGsapPlugins, gsap, ScrollTrigger, shouldSimplifyMotion } from '../../lib/animation'

const PILLARS = [
  { key: 'innovate' as const, Icon: LightBulbIcon },
  { key: 'train' as const, Icon: AcademicCapIcon },
  { key: 'support' as const, Icon: RocketLaunchIcon },
]

/**
 * `wordClassName` est posé sur chaque mot : un `bg-clip-text` sur le parent ne se peint pas
 * dans des enfants transformés (les mots animés resteraient transparents).
 */
function MissionWords({ text, wordClassName = '' }: { text: string; wordClassName?: string }) {
  const words = text.trim().split(/\s+/)
  return (
    <span className="inline">
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="mission-word-wrap inline-block overflow-hidden align-bottom">
          <span className={`mission-word inline-block ${wordClassName}`}>
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </span>
  )
}

function MissionShowcase() {
  const { language, t } = useLanguage()
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const show = () => {
      gsap.set(
        root.querySelectorAll(
          '.mission-line, .mission-eyebrow-label, .mission-word, .mission-copy, .mission-cta, .mission-visual, .mission-frame, .mission-pillar, .mission-pillar-icon, .mission-orbit, .mission-glow',
        ),
        { opacity: 1, clearProps: 'clipPath,filter' },
      )
    }

    if (shouldSimplifyMotion()) {
      show()
      return
    }

    ensureGsapPlugins()
    const ctx = gsap.context(() => {
      const line = root.querySelector('.mission-line')
      const eyebrow = root.querySelector('.mission-eyebrow-label')
      const words = root.querySelectorAll('.mission-word')
      const copy = root.querySelector('.mission-copy')
      const cta = root.querySelector('.mission-cta')
      const visual = root.querySelector('.mission-visual')
      const frame = root.querySelector('.mission-frame')
      const glow = root.querySelector('.mission-glow')
      const orbits = root.querySelectorAll('.mission-orbit')
      const pillars = root.querySelectorAll('.mission-pillar')
      const icons = root.querySelectorAll('.mission-pillar-icon')

      gsap.set(line, { scaleX: 0, transformOrigin: 'left center' })
      gsap.set([eyebrow, copy, cta], { opacity: 0, y: 18 })
      gsap.set(words, { yPercent: 110, opacity: 0 })
      gsap.set(pillars, { opacity: 0, x: -18 })
      gsap.set(icons, { scale: 0.45, rotate: -12, opacity: 0 })
      gsap.set(visual, { opacity: 0, y: 36, scale: 0.94 })
      gsap.set(frame, { clipPath: 'inset(14% 10% 14% 10% round 1.75rem)' })
      gsap.set(glow, { opacity: 0, scale: 0.7 })
      gsap.set(orbits, { opacity: 0, scale: 0.86 })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: root,
          start: 'top 72%',
          once: true,
        },
        onComplete: () => {
          show()
          gsap.to(orbits[0], { rotate: '+=360', duration: 56, repeat: -1, ease: 'none' })
          gsap.to(orbits[1], { rotate: '-=360', duration: 42, repeat: -1, ease: 'none' })
          gsap.to(orbits[2], { rotate: '+=360', duration: 30, repeat: -1, ease: 'none' })
          if (visual) {
            gsap.to(visual, {
              y: -8,
              duration: 3.4,
              yoyo: true,
              repeat: -1,
              ease: 'sine.inOut',
            })
          }
          if (glow) {
            gsap.to(glow, {
              opacity: 0.85,
              scale: 1.06,
              duration: 2.8,
              yoyo: true,
              repeat: -1,
              ease: 'sine.inOut',
            })
          }
        },
      })

      if (line) tl.to(line, { scaleX: 1, duration: 0.55 }, 0)
      if (eyebrow) tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.45 }, 0.08)
      if (words.length) {
        tl.to(
          words,
          { yPercent: 0, opacity: 1, duration: 0.62, stagger: 0.035, ease: 'power4.out' },
          0.16,
        )
      }
      if (copy) tl.to(copy, { opacity: 1, y: 0, duration: 0.5 }, 0.42)
      if (pillars.length) {
        tl.to(pillars, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1 }, 0.5)
      }
      if (icons.length) {
        tl.to(
          icons,
          { opacity: 1, scale: 1, rotate: 0, duration: 0.48, stagger: 0.1, ease: 'back.out(1.6)' },
          0.5,
        )
      }
      if (cta) tl.to(cta, { opacity: 1, y: 0, duration: 0.42 }, 0.78)
      if (visual) tl.to(visual, { opacity: 1, y: 0, scale: 1, duration: 0.85 }, 0.22)
      if (frame) {
        tl.to(
          frame,
          { clipPath: 'inset(0% 0% 0% 0% round 1.75rem)', duration: 0.95, ease: 'power3.inOut' },
          0.22,
        )
      }
      if (glow) tl.to(glow, { opacity: 1, scale: 1, duration: 0.8 }, 0.32)
      if (orbits.length) tl.to(orbits, { opacity: 1, scale: 1, duration: 0.7, stagger: 0.1 }, 0.38)

      if (visual) {
        gsap.fromTo(
          visual,
          { yPercent: 6 },
          {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          },
        )
      }

      requestAnimationFrame(() => ScrollTrigger.refresh())
    }, root)

    const safety = window.setTimeout(show, 3200)
    return () => {
      window.clearTimeout(safety)
      ctx.revert()
      show()
    }
  }, [language, t])

  return (
    <section
      id="mission"
      ref={rootRef}
      className="relative z-10 bg-transparent"
    >
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-28 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            <div className="mission-eyebrow mb-4 flex items-center gap-3 md:mb-5">
              <span
                className="mission-line h-px w-8 origin-left bg-accent-400"
                aria-hidden="true"
              />
              <p className="mission-eyebrow-label text-xs font-semibold uppercase tracking-[0.28em] text-accent-400 sm:tracking-[0.35em]">
                {t('home.mission.title')}
              </p>
            </div>

            <h2 className="text-balance font-display text-[1.75rem] leading-tight text-white sm:text-3xl md:text-4xl xl:text-[2.65rem] xl:leading-[1.15]">
              <MissionWords text={t('home.mission.headline')} />{' '}
              <MissionWords
                text={t('home.mission.headlineAccent')}
                wordClassName="bg-gradient-to-r from-accent-400 to-[#FDCF02] bg-clip-text text-transparent"
              />
            </h2>

            <p className="mission-copy mt-5 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
              {t('home.mission.text')}
            </p>

            <div className="mt-6 flex flex-col gap-4 md:mt-8 md:gap-5">
              {PILLARS.map(({ key, Icon }) => (
                <div key={key} className="mission-pillar flex items-center gap-4">
                  <span className="mission-pillar-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent-400/30 bg-accent-400/10 text-accent-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="font-display text-base text-white md:text-lg">
                    {t(`home.mission.pillars.${key}`)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mission-cta mt-6 md:mt-8">
              <Button
                to="/about"
                variant="outline"
                size="md"
                className="w-full justify-center !border-accent-400/80 !bg-transparent !text-accent-400 hover:!border-accent-400 hover:!bg-accent-400/10 sm:w-auto"
                icon={<ArrowRightIcon className="h-4 w-4" />}
                iconPosition="right"
              >
                {t('home.mission.cta')}
              </Button>
            </div>
          </div>

          <div className="relative flex min-w-0 items-center justify-center">
            <div className="mission-orbit pointer-events-none absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-400/25 will-change-transform" />
            <div className="mission-orbit pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-400/15 will-change-transform" />
            <div className="mission-orbit pointer-events-none absolute left-1/2 top-1/2 h-[64%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-400/20 will-change-transform" />

            <div className="mission-visual relative z-10 w-full will-change-transform">
              <div
                className="mission-glow pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.35),rgba(253,192,2,0.12)_45%,transparent_70%)] blur-2xl"
                aria-hidden="true"
              />
              <div className="mission-frame relative overflow-hidden rounded-[1.75rem]">
                <OptimizedImage
                  src={BRAND_MISSION_IMAGE_PATH}
                  alt={
                    language === 'fr'
                      ? 'Professionnelle interagissant avec une interface numérique sur l’Afrique'
                      : 'Professional interacting with a digital interface about Africa'
                  }
                  width={1024}
                  height={828}
                  className="relative z-10 mx-auto h-auto w-full rounded-[1.75rem] object-cover object-center shadow-[0_28px_80px_-24px_rgba(0,113,252,0.55)] ring-1 ring-white/10 lg:min-h-[28rem] xl:min-h-[32rem]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MissionShowcase
