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
import { ensureGsapPlugins, gsap, shouldSimplifyMotion } from '../../lib/animation'

const PILLARS = [
  { key: 'innovate' as const, Icon: LightBulbIcon },
  { key: 'train' as const, Icon: AcademicCapIcon },
  { key: 'support' as const, Icon: RocketLaunchIcon },
]

function MissionShowcase() {
  const { language, t } = useLanguage()
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const show = () => {
      gsap.set(
        root.querySelectorAll(
          '.mission-eyebrow, .mission-copy, .mission-cta, .mission-visual, .mission-pillar, .mission-orbit',
        ),
        { opacity: 1, clearProps: 'transform,filter' },
      )
    }

    if (shouldSimplifyMotion()) {
      show()
      return
    }

    ensureGsapPlugins()
    const ctx = gsap.context(() => {
      const eyebrow = root.querySelector('.mission-eyebrow')
      const copy = root.querySelectorAll('.mission-copy')
      const cta = root.querySelector('.mission-cta')
      const visual = root.querySelector('.mission-visual')
      const orbits = root.querySelectorAll('.mission-orbit')
      const pillars = root.querySelectorAll('.mission-pillar')

      gsap.set([eyebrow, ...copy, cta, visual, ...pillars], { opacity: 0 })
      gsap.set(eyebrow, { y: 16 })
      gsap.set(copy, { y: 22 })
      gsap.set(cta, { y: 14 })
      gsap.set(visual, { y: 28, scale: 0.96 })
      gsap.set(orbits, { opacity: 0 })
      gsap.set(pillars, { y: 14 })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: root,
          start: 'top 70%',
          once: true,
        },
        onComplete: show,
      })

      if (eyebrow) tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.5 }, 0)
      if (copy.length) tl.to(copy, { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 }, 0.12)
      if (cta) tl.to(cta, { opacity: 1, y: 0, duration: 0.45 }, 0.32)
      if (visual) tl.to(visual, { opacity: 1, y: 0, scale: 1, duration: 0.75 }, 0.18)
      if (orbits.length) tl.to(orbits, { opacity: 1, duration: 0.8, stagger: 0.1 }, 0.28)
      if (pillars.length) tl.to(pillars, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, 0.4)
    }, root)

    const safety = window.setTimeout(show, 2800)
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
      className="relative z-10 overflow-hidden bg-transparent"
    >
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* Colonne gauche — copy + piliers */}
          <div className="min-w-0">
            <div className="mission-eyebrow mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-accent-400" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-400">
                {t('home.mission.title')}
              </p>
            </div>

            <h2 className="mission-copy font-display text-3xl leading-tight text-white md:text-4xl xl:text-[2.65rem] xl:leading-[1.15]">
              {t('home.mission.headline')}{' '}
              <span className="bg-gradient-to-r from-accent-400 to-[#FDCF02] bg-clip-text text-transparent">
                {t('home.mission.headlineAccent')}
              </span>
            </h2>

            <p className="mission-copy mt-5 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
              {t('home.mission.text')}
            </p>

            <div className="mt-8 flex flex-col gap-5">
              {PILLARS.map(({ key, Icon }) => (
                <div key={key} className="mission-pillar flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-accent-400/30 bg-accent-400/10 text-accent-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="font-display text-base text-white md:text-lg">
                    {t(`home.mission.pillars.${key}`)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mission-cta mt-8">
              <Button
                to="/about"
                variant="outline"
                size="md"
                className="!border-accent-400/80 !bg-transparent !text-accent-400 hover:!border-accent-400 hover:!bg-accent-400/10"
                icon={<ArrowRightIcon className="h-4 w-4" />}
                iconPosition="right"
              >
                {t('home.mission.cta')}
              </Button>
            </div>
          </div>

          {/* Droite — 50% largeur, hauteur proportionnelle */}
          <div className="relative flex min-w-0 items-center justify-center">
            <div className="mission-orbit pointer-events-none absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-400/25" />
            <div className="mission-orbit pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-full border border-accent-400/15" />
            <div className="mission-orbit pointer-events-none absolute left-1/2 top-1/2 h-[64%] w-[64%] -translate-x-1/2 -translate-y-1/2 -rotate-6 rounded-full border border-brand-400/20" />

            <div className="mission-visual relative z-10 w-full">
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.35),rgba(253,192,2,0.12)_45%,transparent_70%)] blur-2xl"
                aria-hidden="true"
              />
              <OptimizedImage
                src={BRAND_MISSION_IMAGE_PATH}
                alt={
                  language === 'fr'
                    ? 'Professionnelle interagissant avec une interface numérique sur l’Afrique'
                    : 'Professional interacting with a digital interface about Africa'
                }
                width={1024}
                height={828}
                priority="high"
                skipDerivedFormats
                className="relative z-10 mx-auto h-auto w-full rounded-[1.75rem] object-cover object-center shadow-[0_28px_80px_-24px_rgba(0,113,252,0.55)] ring-1 ring-white/10 lg:min-h-[28rem] xl:min-h-[32rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MissionShowcase
