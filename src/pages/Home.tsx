import HeroHome from '../components/sections/HeroHome'
import ServicesGrid from '../components/sections/ServicesGrid'
import ProgramsPreview from '../components/sections/ProgramsPreview'
import MissionsSection from '../components/sections/MissionsSection'
import ProcessSection from '../components/sections/ProcessSection'
import CTASection from '../components/sections/CTASection'
import SEO from '../components/SEO'
import { HexField } from '../components/sections/HexField'
import { useLanguage } from '../contexts/LanguageContext'
import { getSEOData } from '../data/seoData'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function Home() {
  const { language, t } = useLanguage()
  const seo = getSEOData('/', language)
  const { elementRef: missionRef, isVisible: missionVisible } = useScrollAnimation({
    threshold: 0.15,
  })

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} />
      <HeroHome />

      {/* Mission — bande nuit, continuité visuelle du Hero */}
      <section
        id="mission"
        ref={missionRef}
        className="section-band section-band-night relative overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 opacity-55" aria-hidden="true">
          <HexField density="lite" idPrefix="mission-hex" className="mission-hex-field" />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(0,113,252,0.28),transparent_50%),radial-gradient(ellipse_at_85%_70%,rgba(253,192,2,0.14),transparent_45%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(70vw,520px)] w-[min(70vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(48vw,340px)] w-[min(48vw,340px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-400/15"
          aria-hidden="true"
        />

        <div
          className={`relative mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 md:py-32 lg:px-8 transition-all duration-700 ease-out ${
            missionVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-accent-400">
            {t('home.mission.title')}
          </p>
          <p className="mx-auto mt-10 max-w-3xl font-display text-3xl leading-snug text-[#F3F6FA] sm:text-4xl md:text-5xl md:leading-tight">
            {t('home.mission.text')}
          </p>
          <div
            className="mx-auto mt-12 h-px w-28 bg-gradient-to-r from-transparent via-brand-400 to-transparent"
            aria-hidden="true"
          />
        </div>
      </section>

      <ServicesGrid />
      <ProgramsPreview />
      <MissionsSection />
      <ProcessSection />
      <CTASection />
    </>
  )
}

export default Home
