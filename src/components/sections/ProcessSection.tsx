import type { ComponentType } from 'react'
import {
  LightBulbIcon,
  DocumentCheckIcon,
  RocketLaunchIcon,
  ChartBarIcon,
  ArrowPathIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { Button } from '../ui/Button'
import { HexField } from './HexField'

interface ProcessStep {
  icon: ComponentType<{ className?: string }>
  title: string
  titleEn: string
  description: string
  descriptionEn: string
}

const processSteps: ProcessStep[] = [
  {
    icon: LightBulbIcon,
    title: 'Découverte & Stratégie',
    titleEn: 'Discovery & Strategy',
    description:
      "Analyse approfondie de vos besoins, définition des objectifs et élaboration d'une feuille de route stratégique.",
    descriptionEn:
      'In-depth analysis of your needs, goal definition and development of a strategic roadmap.',
  },
  {
    icon: DocumentCheckIcon,
    title: 'Conception & Planification',
    titleEn: 'Design & Planning',
    description:
      'Architecture technique, design UX/UI et planification détaillée pour garantir la réussite du projet.',
    descriptionEn:
      'Technical architecture, UX/UI design and detailed planning to ensure project success.',
  },
  {
    icon: RocketLaunchIcon,
    title: 'Développement & Implémentation',
    titleEn: 'Development & Implementation',
    description:
      'Développement agile avec des livraisons régulières, tests continus et intégration progressive.',
    descriptionEn:
      'Agile development with regular deliveries, continuous testing and progressive integration.',
  },
  {
    icon: ChartBarIcon,
    title: 'Déploiement & Optimisation',
    titleEn: 'Deployment & Optimization',
    description:
      'Mise en production sécurisée, monitoring des performances et optimisation continue.',
    descriptionEn:
      'Secure production deployment, performance monitoring and continuous optimization.',
  },
  {
    icon: ArrowPathIcon,
    title: 'Support & Évolution',
    titleEn: 'Support & Evolution',
    description:
      'Accompagnement post-lancement, maintenance proactive et évolution selon vos besoins.',
    descriptionEn:
      'Post-launch support, proactive maintenance and evolution according to your needs.',
  },
]

function ProcessSection() {
  const { language } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.08 })

  return (
    <section
      ref={elementRef}
      id="process"
      className="section-band section-band-night relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
        <HexField density="lite" idPrefix="process-hex" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,113,252,0.18),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div
          className={`mx-auto max-w-3xl text-center transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-400">
            {language === 'fr' ? 'Notre Approche' : 'Our Approach'}
          </p>
          <h2 className="mt-3 font-display text-3xl text-white md:text-5xl">
            {language === 'fr'
              ? 'Un Processus Structuré pour Votre Réussite'
              : 'A Structured Process for Your Success'}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
            {language === 'fr'
              ? 'De la conception à la mise en production, nous vous accompagnons à chaque étape avec une méthodologie éprouvée et une communication transparente.'
              : 'From design to production, we accompany you at every step with proven methodology and transparent communication.'}
          </p>
        </div>

        <ol className="relative mt-16 space-y-5 md:mt-20">
          <div
            className="pointer-events-none absolute left-[1.65rem] top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-brand-400 via-accent-400/80 to-transparent md:left-[2.15rem] md:block"
            aria-hidden="true"
          />

          {processSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <li
                key={step.title}
                className={`group relative grid gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition-all duration-500 hover:border-brand-400/35 hover:bg-white/[0.07] md:grid-cols-[4.5rem_1fr] md:gap-6 md:p-7 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${120 + index * 80}ms` }}
              >
                <div className="relative z-10 flex items-start gap-4 md:block">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-brand-500/25 text-brand-200 transition-colors group-hover:border-accent-400/40 group-hover:text-accent-300 md:h-14 md:w-14">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-display text-sm font-semibold text-accent-400 md:mt-3 md:block md:text-center">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl text-white md:text-2xl">
                    {language === 'fr' ? step.title : step.titleEn}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/60 md:text-base">
                    {language === 'fr' ? step.description : step.descriptionEn}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>

        <div
          className={`mt-14 text-center transition-all duration-700 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="mb-6 text-lg text-white/70">
            {language === 'fr' ? 'Prêt à démarrer votre projet ?' : 'Ready to start your project?'}
          </p>
          <Button
            to="/contact"
            variant="primary"
            size="lg"
            className="btn-premium"
            icon={<ArrowRightIcon className="h-5 w-5" />}
            iconPosition="right"
          >
            {language === 'fr' ? 'Discutons de votre projet' : "Let's discuss your project"}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
