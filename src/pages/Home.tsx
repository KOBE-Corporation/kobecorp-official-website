import HeroHome from '../components/sections/HeroHome'
import MissionShowcase from '../components/sections/MissionShowcase'
import StackMarquee from '../components/sections/StackMarquee'
import PartnersSection from '../components/sections/PartnersSection'
import ServicesGrid from '../components/sections/ServicesGrid'
import ImpactSplit from '../components/sections/ImpactSplit'
import ProgramsPreview from '../components/sections/ProgramsPreview'
import PortfolioPreview from '../components/sections/PortfolioPreview'
import MissionsSection from '../components/sections/MissionsSection'
import BuildPrinciples from '../components/sections/BuildPrinciples'
import ProcessSection from '../components/sections/ProcessSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CTASection from '../components/sections/CTASection'
import SEO from '../components/SEO'
import { HomeScrollPolish } from '../components/motion/HomeScrollPolish'
import { HexField } from '../components/sections/HexField'
import { SectionRail } from '../components/navigation/SectionRail'
import { useLanguage } from '../contexts/LanguageContext'
import { getSEOData } from '../data/seoData'

const RAIL_SECTIONS = [
  ['hero', 'home'],
  ['mission', 'mission'],
  ['services', 'services'],
  ['programs', 'programs'],
  ['impact', 'impact'],
  ['portfolio', 'portfolio'],
  ['process', 'process'],
  ['principles', 'principles'],
  ['stack', 'stack'],
  ['missions', 'missions'],
  ['voices', 'voices'],
  ['cta', 'contact'],
  ['partners', 'partners'],
] as const

function Home() {
  const { language, t } = useLanguage()
  const seo = getSEOData('/', language)
  const railSections = RAIL_SECTIONS.map(([id, key]) => ({ id, label: t(`nav.sections.${key}`) }))

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} />
      <HomeScrollPolish />
      <SectionRail sections={railSections} />

      {/* Bande nuit continue Hero + Mission — un seul fond, sans couture */}
      <div id="night-band" className="relative isolate bg-[#050914]">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="pointer-events-none absolute inset-0 bg-[#050914]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_8%,rgba(0,113,252,0.28),transparent_52%),radial-gradient(ellipse_at_88%_18%,rgba(253,192,2,0.12),transparent_46%),radial-gradient(ellipse_at_70%_55%,rgba(31,195,251,0.1),transparent_50%),radial-gradient(ellipse_at_45%_100%,rgba(0,113,252,0.16),transparent_55%)]" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.22]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
              maskImage: 'radial-gradient(ellipse at 50% 45%, black 25%, transparent 78%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, black 25%, transparent 78%)',
            }}
          />
          <div className="absolute inset-0 hero-hex-field">
            <HexField density="full" idPrefix="hero-mission-hex" interactive />
          </div>
        </div>

        <HeroHome />
        <MissionShowcase />
      </div>
      <ServicesGrid />
      <ProgramsPreview />
      <ImpactSplit />
      <PortfolioPreview />
      {/* Bande nuit continue Process + Principes */}
      <div id="approach-band" className="relative isolate bg-night-bg text-[#f3f6fa]">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="pointer-events-none absolute inset-0 bg-[#050914]" />
          <div className="process-bg-glow pointer-events-none absolute inset-0" />
          <div className="process-bg-streaks pointer-events-none absolute inset-0" />
          <div className="principles-bg-grid pointer-events-none absolute inset-0 opacity-70" />
          <div className="process-bg-orbs pointer-events-none absolute inset-0">
            <span className="process-orb process-orb--cyan" />
            <span className="process-orb process-orb--amber" />
            <span className="process-orb process-orb--blue" />
          </div>
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <HexField density="lite" idPrefix="approach-hex" />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,20,0.2)_0%,transparent_12%,transparent_88%,rgba(5,9,20,0.35)_100%)]" />
        </div>

        <ProcessSection />
        <BuildPrinciples />
      </div>
      <StackMarquee />
      <MissionsSection />
      {/* Bande nuit continue Voices + CTA */}
      <div id="legacy-band" className="relative isolate bg-night-bg text-[#f3f6fa]">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="pointer-events-none absolute inset-0 bg-[#050914]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_8%,rgba(0,113,252,0.26),transparent_48%),radial-gradient(ellipse_at_85%_55%,rgba(253,192,2,0.12),transparent_42%),radial-gradient(ellipse_at_40%_100%,rgba(0,113,252,0.28),transparent_50%)]" />
          <div className="process-bg-streaks pointer-events-none absolute inset-0 opacity-70" />
          <div className="principles-bg-grid pointer-events-none absolute inset-0 opacity-55" />
          <div className="process-bg-orbs pointer-events-none absolute inset-0">
            <span className="process-orb process-orb--blue" />
            <span className="process-orb process-orb--amber" />
            <span className="process-orb process-orb--cyan" />
          </div>
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <HexField density="lite" idPrefix="legacy-hex" />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,20,0.2)_0%,transparent_12%,transparent_88%,rgba(5,9,20,0.4)_100%)]" />
        </div>

        <TestimonialsSection />
        <CTASection />
      </div>
      <PartnersSection />
    </>
  )
}

export default Home
