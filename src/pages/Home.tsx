import HeroHome from '../components/sections/HeroHome'
import ServicesGrid from '../components/sections/ServicesGrid'
import ProgramsPreview from '../components/sections/ProgramsPreview'
import MissionsSection from '../components/sections/MissionsSection'
import ProcessSection from '../components/sections/ProcessSection'
import CTASection from '../components/sections/CTASection'
import { Card } from '../components/ui/Card'
import SEO from '../components/SEO'
import { useLanguage } from '../contexts/LanguageContext'
import { getSEOData } from '../data/seoData'

function Home() {
  const { language, t } = useLanguage()
  const seo = getSEOData('/', language)

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
      />
      {/* Hero full-bleed : premier viewport sous le header */}
      <HeroHome />

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-4 py-16 sm:px-6 md:gap-24 md:py-20 lg:px-8">
        <section id="mission" className="mx-auto max-w-3xl">
          <Card elevation="lg" hover={false} className="group relative overflow-hidden">
            <div className="relative z-10 space-y-6 p-8 text-center md:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-600">
                {t('home.mission.title')}
              </p>
              <p className="mx-auto max-w-2xl text-lg leading-relaxed text-neutral-700 md:text-xl">
                {t('home.mission.text')}
              </p>
            </div>
          </Card>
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
