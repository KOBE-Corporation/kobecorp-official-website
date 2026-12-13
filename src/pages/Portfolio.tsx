import { useLanguage } from '../contexts/LanguageContext'
import { ArrowRightIcon, SparklesIcon } from '@heroicons/react/24/outline'
import SEO from '../components/SEO'
import { getSEOData } from '../data/seoData'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/sections/PageHero'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

/** Emplacements prêts pour de futurs projets — aucun faux cas client. */
const PLACEHOLDER_SLOTS = 3

function Portfolio() {
  const { language } = useLanguage()
  const seo = getSEOData('/portfolio', language)
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.15 })

  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} />
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 md:pb-20 lg:px-8">
        <PageHero
          badge={language === 'fr' ? 'Portfolio' : 'Portfolio'}
          badgeIcon={<SparklesIcon className="h-4 w-4" />}
          title={language === 'fr' ? 'Nos réalisations' : 'Our work'}
          subtitle={
            language === 'fr'
              ? 'Espace dédié aux prochaines études de cas KOBE — honnête, extensible, sans inventaire fictif.'
              : 'A space for upcoming KOBE case studies — honest, extensible, with no fictional inventory.'
          }
        />

        <div
          ref={elementRef}
          className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          } transition-all duration-1000`}
        >
          {Array.from({ length: PLACEHOLDER_SLOTS }).map((_, index) => (
            <article
              key={index}
              className="group relative flex min-h-[280px] flex-col overflow-hidden rounded-2xl border border-dashed border-brand-200/80 bg-gradient-to-br from-white via-brand-50/40 to-accent-50/30 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[0_24px_50px_-30px_rgba(0,113,252,0.35)]"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-auto aspect-[16/10] w-full overflow-hidden rounded-xl bg-[linear-gradient(135deg,rgba(0,113,252,0.12),rgba(253,192,2,0.1))]">
                <div className="flex h-full items-center justify-center">
                  <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-brand-500/70">
                    {language === 'fr' ? 'À venir' : 'Coming soon'}
                  </span>
                </div>
              </div>
              <h3 className="mt-5 font-display text-lg text-ink">
                {language === 'fr' ? `Projet ${index + 1}` : `Project ${index + 1}`}
              </h3>
              <p className="mt-1 text-sm text-neutral-500">
                {language === 'fr'
                  ? 'Emplacement réservé pour une réalisation client.'
                  : 'Reserved slot for a client case study.'}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="mx-auto mb-6 max-w-xl text-neutral-600">
            {language === 'fr'
              ? 'Vous avez un projet en tête ? Construisons-le ensemble.'
              : 'Have a project in mind? Let’s build it together.'}
          </p>
          <Button
            to="/contact"
            variant="primary"
            size="lg"
            className="btn-premium"
            icon={<ArrowRightIcon className="h-5 w-5" />}
            iconPosition="right"
          >
            {language === 'fr' ? 'Discutons de votre idée' : "Let's discuss your idea"}
          </Button>
        </div>
      </div>
    </>
  )
}

export default Portfolio
