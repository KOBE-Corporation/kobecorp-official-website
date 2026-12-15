import { useState } from 'react'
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
  const [active, setActive] = useState(0)

  const step = processSteps[active]
  const StepIcon = step.icon

  return (
    <section
      ref={elementRef}
      id="process"
      className="section-band section-band-frost relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,113,252,0.08),transparent_50%),radial-gradient(ellipse_at_100%_100%,rgba(253,192,2,0.06),transparent_40%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div
          className={`mx-auto max-w-3xl text-center transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
            {language === 'fr' ? 'Notre Approche' : 'Our Approach'}
          </p>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-5xl">
            {language === 'fr'
              ? 'Un Processus Structuré pour Votre Réussite'
              : 'A Structured Process for Your Success'}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
            {language === 'fr'
              ? 'De la conception à la mise en production, nous vous accompagnons à chaque étape avec une méthodologie éprouvée et une communication transparente.'
              : 'From design to production, we accompany you at every step with proven methodology and transparent communication.'}
          </p>
        </div>

        {/* Pipeline horizontal */}
        <ol
          className={`relative mt-14 flex gap-2 overflow-x-auto pb-2 md:mt-16 md:grid md:grid-cols-5 md:gap-3 md:overflow-visible md:pb-0 transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          {/* Ligne de connexion desktop */}
          <div
            className="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-px bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 md:block"
            aria-hidden="true"
          />

          {processSteps.map((item, index) => {
            const Icon = item.icon
            const isActive = active === index
            return (
              <li key={item.title} className="relative min-w-[9.5rem] flex-1 md:min-w-0">
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  className={`group flex w-full flex-col items-center gap-3 rounded-2xl border px-3 py-4 text-center transition-all duration-300 ${
                    isActive
                      ? 'border-brand-300 bg-white shadow-[0_18px_40px_-24px_rgba(0,113,252,0.45)]'
                      : 'border-transparent bg-transparent hover:border-brand-100 hover:bg-white/70'
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ${
                      isActive
                        ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                        : 'border border-brand-100 bg-white text-brand-600'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span
                    className={`font-display text-xs font-semibold tracking-[0.15em] ${
                      isActive ? 'text-brand-600' : 'text-neutral-400'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`line-clamp-2 font-display text-sm leading-snug ${
                      isActive ? 'text-ink' : 'text-neutral-500'
                    }`}
                  >
                    {language === 'fr' ? item.title : item.titleEn}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        {/* Panneau détail */}
        <div
          className={`mt-8 overflow-hidden rounded-[2rem] border border-brand-100 bg-white shadow-[0_28px_60px_-36px_rgba(0,113,252,0.3)] transition-all duration-700 md:mt-10 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="grid md:grid-cols-12">
            <div className="relative flex min-h-[240px] items-end overflow-hidden bg-[#050914] p-8 md:col-span-4 md:min-h-[280px] md:p-10 lg:min-h-full">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(0,113,252,0.28),transparent_55%),radial-gradient(ellipse_at_90%_10%,rgba(253,192,2,0.1),transparent_40%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-16 left-8 h-24 w-24 rotate-12 rounded-3xl border border-brand-400/20"
                aria-hidden="true"
              />
              <div key={step.title} className="relative z-10 animate-fadeInUp">
                <StepIcon className="mb-6 h-12 w-12 text-brand-400" />
                <p className="font-display text-6xl leading-none text-white md:text-7xl">
                  {String(active + 1).padStart(2, '0')}
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 md:col-span-8 md:p-12">
              <div key={`copy-${step.title}`} className="animate-fadeInUp">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
                  {language === 'fr' ? 'Étape' : 'Step'} {String(active + 1).padStart(2, '0')}
                  <span className="mx-2 text-neutral-300">/</span>
                  {String(processSteps.length).padStart(2, '0')}
                </p>
                <h3 className="mt-3 font-display text-2xl text-ink md:text-3xl">
                  {language === 'fr' ? step.title : step.titleEn}
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
                  {language === 'fr' ? step.description : step.descriptionEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`mt-12 text-center transition-all duration-700 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="mb-6 text-lg text-neutral-600">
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
