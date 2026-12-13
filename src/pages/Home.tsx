import HeroHome from '../components/sections/HeroHome'
import ServicesGrid from '../components/sections/ServicesGrid'
import ProgramsPreview from '../components/sections/ProgramsPreview'
import MissionsSection from '../components/sections/MissionsSection'
import ProcessSection from '../components/sections/ProcessSection'
import CTASection from '../components/sections/CTASection'
import SEO from '../components/SEO'
import { useLanguage } from '../contexts/LanguageContext'
import { getSEOData } from '../data/seoData'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function Home() {
  const { language, t } = useLanguage()
  const seo = getSEOData('/', language)
  const { elementRef: missionRef, isVisible: missionVisible } = useScrollAnimation({
    threshold: 0.2,
  })

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
      />
      {/* Hero full-bleed : premier viewport sous le header */}
      <HeroHome />

      {/* Continuité Hero → contenu (le dégradé bas du Hero assure la transition visuelle) */}
      <div className="relative mx-auto flex max-w-7xl flex-col gap-20 px-4 pb-16 pt-4 sm:px-6 md:gap-24 md:pb-20 md:pt-6 lg:px-8">
        <section
          id="mission"
          ref={missionRef}
          className={`mx-auto max-w-3xl transition-all duration-1000 ease-out ${
            missionVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-100/80 bg-[linear-gradient(165deg,#fff_0%,#f3f8ff_55%,#fff8e8_100%)] px-8 py-10 text-center shadow-[0_24px_60px_-36px_rgba(0,113,252,0.35)] md:px-12 md:py-12">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-400/15 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-accent-400/15 blur-3xl"
              aria-hidden="true"
            />
            <p className="relative text-sm font-bold uppercase tracking-[0.25em] text-brand-600">
              {t('home.mission.title')}
            </p>
            <p className="relative mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-neutral-700 md:text-xl">
              {t('home.mission.text')}
            </p>
          </div>
        </section>
        <ServicesGrid />
        <ProgramsPreview />
        <section id="missions">
          <MissionsSection />
        </section>
        <ProcessSection />
        <section id="cta" className="pb-8">
          <CTASection />
        </section>
      </div>
    </>
  )
}

export default Home
