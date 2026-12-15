import { useEffect, useRef } from 'react'
import HeroHome from '../components/sections/HeroHome'
import StackMarquee from '../components/sections/StackMarquee'
import PartnersSection from '../components/sections/PartnersSection'
import ServicesGrid from '../components/sections/ServicesGrid'
import ImpactSplit from '../components/sections/ImpactSplit'
import ProgramsPreview from '../components/sections/ProgramsPreview'
import MissionsSection from '../components/sections/MissionsSection'
import BuildPrinciples from '../components/sections/BuildPrinciples'
import ProcessSection from '../components/sections/ProcessSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CTASection from '../components/sections/CTASection'
import SEO from '../components/SEO'
import { HexField } from '../components/sections/HexField'
import { useLanguage } from '../contexts/LanguageContext'
import { getSEOData } from '../data/seoData'
import { ensureGsapPlugins, gsap, shouldSimplifyMotion } from '../lib/animation'

function MissionWords({ text }: { text: string }) {
  const words = text.trim().split(/\s+/)
  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="mission-word-mask inline-block overflow-hidden align-bottom">
          <span className="mission-word inline-block will-change-transform">
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </>
  )
}

function Home() {
  const { language, t } = useLanguage()
  const seo = getSEOData('/', language)
  const missionRef = useRef<HTMLElement>(null)
  const missionText = t('home.mission.text')
  const missionTitle = t('home.mission.title')

  useEffect(() => {
    const root = missionRef.current
    if (!root) return

    const show = () => {
      gsap.set(root.querySelectorAll('.mission-eyebrow, .mission-word, .mission-rule, .mission-ring'), {
        opacity: 1,
        clearProps: 'transform,filter,clipPath',
      })
      gsap.set(root.querySelectorAll('.mission-rule'), { scaleX: 1 })
    }

    if (shouldSimplifyMotion()) {
      show()
      return
    }

    ensureGsapPlugins()
    const ctx = gsap.context(() => {
      const eyebrow = root.querySelector('.mission-eyebrow')
      const words = root.querySelectorAll('.mission-word')
      const rule = root.querySelector('.mission-rule')
      const rings = root.querySelectorAll('.mission-ring')

      gsap.set(eyebrow, { opacity: 0, y: 18 })
      gsap.set(words, { opacity: 0, yPercent: 110 })
      gsap.set(rule, { opacity: 0, scaleX: 0 })
      gsap.set(rings, { opacity: 0 })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: root,
          start: 'top 72%',
          once: true,
        },
        onComplete: show,
      })

      if (rings.length) {
        tl.to(rings, { opacity: 1, duration: 1.1, stagger: 0.14, ease: 'power2.out' }, 0)
      }
      if (eyebrow) {
        tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.55 }, 0.12)
      }
      if (words.length) {
        tl.to(
          words,
          { opacity: 1, yPercent: 0, duration: 0.7, stagger: 0.045, ease: 'power3.out' },
          0.28,
        )
      }
      if (rule) {
        tl.to(rule, { opacity: 1, scaleX: 1, duration: 0.65, ease: 'power2.out' }, '-=0.35')
      }
    }, root)

    const safety = window.setTimeout(show, 2800)
    return () => {
      window.clearTimeout(safety)
      ctx.revert()
      show()
    }
  }, [language, missionText, missionTitle])

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} />

      {/* Continuum Hero → Mission : un seul fond nuit + hex */}
      <div className="relative isolate bg-night-bg">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="pointer-events-none absolute inset-0 bg-night-bg" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_16%_12%,rgba(0,113,252,0.28),transparent_46%),radial-gradient(ellipse_at_82%_18%,rgba(253,192,2,0.14),transparent_40%),radial-gradient(ellipse_at_70%_55%,rgba(31,195,251,0.14),transparent_42%),radial-gradient(ellipse_at_40%_85%,rgba(2,45,143,0.4),transparent_50%)]" />
          <div className="absolute inset-0 hero-hex-field">
            <HexField density="full" idPrefix="hero-mission-hex" interactive />
          </div>
        </div>

        <HeroHome />

        <section
          id="mission"
          ref={missionRef}
          className="relative z-10 overflow-hidden bg-transparent"
        >
          <div
            className="mission-ring pointer-events-none absolute left-1/2 top-1/2 h-[min(70vw,520px)] w-[min(70vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
            aria-hidden="true"
          />
          <div
            className="mission-ring pointer-events-none absolute left-1/2 top-1/2 h-[min(48vw,340px)] w-[min(48vw,340px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-400/15"
            aria-hidden="true"
          />

          <div className="relative mx-auto flex min-h-[65vh] max-w-5xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 md:py-28 lg:px-8">
            <p className="mission-eyebrow text-xs font-semibold uppercase tracking-[0.4em] text-accent-400">
              {missionTitle}
            </p>
            <p className="mx-auto mt-10 max-w-3xl font-display text-3xl leading-snug text-[#F3F6FA] sm:text-4xl md:text-5xl md:leading-tight">
              <MissionWords text={missionText} />
            </p>
            <div
              className="mission-rule mx-auto mt-12 h-px w-28 origin-center bg-gradient-to-r from-transparent via-brand-400 to-transparent"
              aria-hidden="true"
            />
          </div>
        </section>
      </div>

      <ServicesGrid />
      <ImpactSplit />
      <ProgramsPreview />
      <MissionsSection />
      <BuildPrinciples />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
      <StackMarquee />
      <PartnersSection />
    </>
  )
}

export default Home
