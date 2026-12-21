import { useEffect, useState } from 'react'
import type { ComponentType, ReactNode } from 'react'
import {
  MagnifyingGlassIcon,
  PencilSquareIcon,
  CodeBracketIcon,
  RocketLaunchIcon,
  LifebuoyIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline'
import { NavLink } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { shouldSimplifyMotion } from '../../lib/animation'
import { localizePath } from '../../utils/locale'
import { OptimizedImage } from '../OptimizedImage'

interface ProcessStep {
  icon: ComponentType<{ className?: string }>
  title: string
  titleEn: string
  highlight: string
  highlightEn: string
  description: string
  descriptionEn: string
  image: string
  imageAlt: string
  imageAltEn: string
}

const processSteps: ProcessStep[] = [
  {
    icon: MagnifyingGlassIcon,
    title: 'Découverte &',
    titleEn: 'Discovery &',
    highlight: 'Stratégie',
    highlightEn: 'Strategy',
    description:
      "Analyse approfondie de vos besoins, définition des objectifs et élaboration d'une feuille de route stratégique.",
    descriptionEn:
      'In-depth analysis of your needs, goal definition and development of a strategic roadmap.',
    image: '/assets/brand/process/step-01-discovery.jpg',
    imageAlt: 'Atelier stratégique autour d’une table holographique',
    imageAltEn: 'Strategy workshop around a holographic table',
  },
  {
    icon: PencilSquareIcon,
    title: 'Conception &',
    titleEn: 'Design &',
    highlight: 'Planification',
    highlightEn: 'Planning',
    description:
      'Architecture technique, design UX/UI et planification détaillée pour garantir la réussite du projet.',
    descriptionEn:
      'Technical architecture, UX/UI design and detailed planning to ensure project success.',
    image: '/assets/brand/process/step-02-design.png',
    imageAlt: 'Conception UX sur table lumineuse',
    imageAltEn: 'UX design on a light table',
  },
  {
    icon: CodeBracketIcon,
    title: 'Développement &',
    titleEn: 'Development &',
    highlight: 'Implémentation',
    highlightEn: 'Implementation',
    description:
      'Développement agile avec des livraisons régulières, tests continus et intégration progressive.',
    descriptionEn:
      'Agile development with regular deliveries, continuous testing and progressive integration.',
    image: '/assets/brand/process/step-03-develop.png',
    imageAlt: 'Développeur concentré devant plusieurs écrans de code',
    imageAltEn: 'Developer focused on multiple code screens',
  },
  {
    icon: RocketLaunchIcon,
    title: 'Déploiement &',
    titleEn: 'Deployment &',
    highlight: 'Optimisation',
    highlightEn: 'Optimization',
    description:
      'Mise en production sécurisée, monitoring des performances et optimisation continue.',
    descriptionEn:
      'Secure production deployment, performance monitoring and continuous optimization.',
    image: '/assets/brand/process/step-04-deploy.jpg',
    imageAlt: 'Salle serveurs et tableaux de bord cloud',
    imageAltEn: 'Server room and cloud dashboards',
  },
  {
    icon: LifebuoyIcon,
    title: 'Support &',
    titleEn: 'Support &',
    highlight: 'Évolution',
    highlightEn: 'Evolution',
    description:
      'Accompagnement post-lancement, maintenance proactive et évolution selon vos besoins.',
    descriptionEn:
      'Post-launch support, proactive maintenance and evolution according to your needs.',
    image: '/assets/brand/process/step-05-support.jpg',
    imageAlt: 'Centre d’opérations et support en temps réel',
    imageAltEn: 'Operations center and real-time support',
  },
]

function HexFrame({
  active,
  done,
  children,
}: {
  active: boolean
  done: boolean
  children: ReactNode
}) {
  return (
    <span
      className={`process-hex relative flex h-[4.25rem] w-[4.25rem] items-center justify-center transition-all duration-300 md:h-[4.75rem] md:w-[4.75rem] ${
        active
          ? 'process-hex--active text-brand-300'
          : done
            ? 'text-brand-400/90'
            : 'text-white/70'
      }`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
      >
        {active && (
          <path
            d="M40 6 L68 22 L68 58 L40 74 L12 58 L12 22 Z"
            className="stroke-brand-400/35"
            strokeWidth="5"
            fill="none"
          />
        )}
        <path
          d="M40 10 L64 24 L64 56 L40 70 L16 56 L16 24 Z"
          className={
            active
              ? 'fill-brand-500/20 stroke-brand-300'
              : done
                ? 'fill-brand-500/10 stroke-brand-400/70'
                : 'fill-white/[0.03] stroke-white/20'
          }
          strokeWidth={active ? 2.4 : 1.4}
        />
        {(active || done) && (
          <path
            d="M40 18 L56 27 L56 53 L40 62 L24 53 L24 27 Z"
            className={active ? 'stroke-brand-400/25' : 'stroke-brand-400/10'}
            strokeWidth="1"
            fill="none"
          />
        )}
      </svg>
      <span className="relative z-10">{children}</span>
      {active && <span className="process-hex-pulse" aria-hidden="true" />}
    </span>
  )
}

function ProcessSection() {
  const { language } = useLanguage()
  // triggerOnce: false — l’autoplay ne tourne que lorsque la section est à l’écran
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.08, triggerOnce: false })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const step = processSteps[active]
  const StepIcon = step.icon
  const progress = ((active + 1) / processSteps.length) * 100

  useEffect(() => {
    if (shouldSimplifyMotion() || paused || !isVisible) return
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % processSteps.length)
    }, 5500)
    return () => window.clearInterval(id)
  }, [paused, isVisible, active])

  return (
    <section
      ref={elementRef}
      id="process"
      className="section-band relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 md:pb-12 md:pt-28 lg:px-8">
        {/* En-tête */}
        <div data-home-header className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-accent-400">
            <span className="h-px w-8 bg-accent-400" aria-hidden="true" />
            {language === 'fr' ? 'Notre Approche' : 'Our Approach'}
          </p>
          <h2 className="mt-4 text-balance font-display text-[1.75rem] text-white sm:text-3xl md:text-5xl md:leading-tight">
            {language === 'fr' ? (
              <>
                Un processus structuré pour votre{' '}
                <span className="text-brand-400">réussite</span>
              </>
            ) : (
              <>
                A structured process for your{' '}
                <span className="text-brand-400">success</span>
              </>
            )}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
            {language === 'fr'
              ? 'De la conception à la mise en production, nous vous accompagnons à chaque étape avec une méthodologie éprouvée et une communication transparente.'
              : 'From design to production, we accompany you at every step with proven methodology and transparent communication.'}
          </p>
        </div>

        {/* Timeline hexagonale */}
        <div className="relative mt-10 md:mt-16">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#050914] to-transparent md:hidden"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#050914] to-transparent md:hidden"
            aria-hidden="true"
          />
        <ol
          data-stagger
          className="relative flex snap-x snap-mandatory gap-0 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-5 md:gap-0 md:overflow-visible md:pb-0 md:snap-none [&::-webkit-scrollbar]:hidden"
        >
          {processSteps.map((item, index) => {
            const Icon = item.icon
            const isActive = active === index
            const isDone = index < active
            const isLast = index === processSteps.length - 1
            return (
              <li
                key={item.image}
                className="relative min-w-[82%] flex-1 snap-center sm:min-w-[11rem] md:min-w-0"
              >
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  className="group relative z-10 flex w-full flex-col items-center gap-3.5 px-2 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
                  aria-pressed={isActive}
                >
                  <div className="relative flex h-[4.75rem] w-full items-center justify-center md:h-[5.25rem]">
                    {index > 0 && (
                      <span
                        className={`process-rail absolute right-1/2 left-0 top-1/2 hidden h-[2px] -translate-y-1/2 md:block ${
                          isDone || isActive ? 'process-rail--lit' : ''
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    {!isLast && (
                      <span
                        className={`process-rail absolute left-1/2 right-0 top-1/2 hidden h-[2px] -translate-y-1/2 md:block ${
                          isDone ? 'process-rail--lit' : ''
                        }`}
                        aria-hidden="true"
                      >
                        <span
                          className={`process-rail-dot ${
                            isDone || isActive ? 'process-rail-dot--lit' : ''
                          }`}
                        />
                      </span>
                    )}
                    <HexFrame active={isActive} done={isDone}>
                      <Icon
                        className={`h-6 w-6 transition-transform duration-300 md:h-7 md:w-7 ${
                          isActive
                            ? 'scale-110 drop-shadow-[0_0_12px_rgba(31,195,251,0.85)]'
                            : 'group-hover:scale-105'
                        }`}
                      />
                    </HexFrame>
                  </div>

                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-display text-[0.65rem] font-semibold tracking-[0.22em] transition-colors duration-300 ${
                      isActive
                        ? 'border-brand-400/50 bg-brand-500/15 text-brand-300'
                        : isDone
                          ? 'border-brand-400/25 bg-brand-500/5 text-brand-400/80'
                          : 'border-white/10 bg-white/[0.03] text-white/40'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span
                    className={`line-clamp-2 max-w-[10.5rem] font-display text-[0.95rem] leading-snug transition-colors duration-300 md:text-base ${
                      isActive ? 'text-white' : 'text-white/55 group-hover:text-white/85'
                    }`}
                  >
                    {language === 'fr' ? (
                      <>
                        {item.title}{' '}
                        <span className={isActive ? 'text-brand-400' : ''}>{item.highlight}</span>
                      </>
                    ) : (
                      <>
                        {item.titleEn}{' '}
                        <span className={isActive ? 'text-brand-400' : ''}>{item.highlightEn}</span>
                      </>
                    )}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
          <div className="mt-3 flex justify-center gap-1.5 md:hidden">
            {processSteps.map((item, index) => (
              <button
                key={`dot-${item.image}`}
                type="button"
                onClick={() => setActive(index)}
                className="flex h-10 w-10 items-center justify-center"
                aria-label={language === 'fr' ? `${item.title} ${item.highlight}` : `${item.titleEn} ${item.highlightEn}`}
              >
                <span
                  className={`block rounded-full transition-all ${
                    active === index ? 'h-2 w-6 bg-brand-400' : 'h-2 w-2 bg-white/25'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Panneau détail */}
        <div
          data-home-panel
          className="process-detail mt-10 overflow-hidden rounded-[1.75rem] border border-brand-400/35 bg-[#07111f]/70 shadow-[0_0_0_1px_rgba(31,195,251,0.08),0_28px_80px_-28px_rgba(0,113,252,0.55)] backdrop-blur-md md:mt-12"
        >
          <div className="grid md:grid-cols-12 md:min-h-[460px] lg:min-h-[520px]">
            <div className="relative min-h-[200px] overflow-hidden sm:min-h-[240px] md:col-span-5 md:min-h-full">
              <OptimizedImage
                key={step.image}
                src={step.image}
                alt={language === 'fr' ? step.imageAlt : step.imageAltEn}
                className="absolute inset-0 h-full w-full object-cover animate-fadeInUp"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#07111f]/40"
                aria-hidden="true"
              />
              <div className="absolute bottom-6 left-6 flex h-14 w-14 items-center justify-center rounded-xl border border-brand-400/40 bg-[#050914]/55 text-brand-300 backdrop-blur-sm md:bottom-8 md:left-8">
                <StepIcon className="h-7 w-7" />
              </div>
            </div>

            <div className="flex flex-col justify-center p-5 sm:p-8 md:col-span-7 md:p-12 lg:p-14 xl:p-16">
              <div key={`copy-${step.image}`} className="animate-fadeInUp">
                <div className="flex items-center gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55 md:text-sm">
                    {language === 'fr' ? 'Étape' : 'Step'}{' '}
                    <span className="text-brand-300">{String(active + 1).padStart(2, '0')}</span>
                    <span className="mx-2 text-white/25">/</span>
                    {String(processSteps.length).padStart(2, '0')}
                  </p>
                  <div className="h-[3px] flex-1 max-w-[10rem] overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-300 transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <h3 className="mt-5 text-balance font-display text-[1.65rem] text-white sm:text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-tight">
                  {language === 'fr' ? step.title : step.titleEn}{' '}
                  <span className="text-brand-400">
                    {language === 'fr' ? step.highlight : step.highlightEn}
                  </span>
                </h3>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg lg:text-xl">
                  {language === 'fr' ? step.description : step.descriptionEn}
                </p>

                <NavLink
                  to={localizePath('/contact', language)}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent-400/80 bg-transparent px-5 py-3.5 text-center text-sm font-semibold text-accent-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400 hover:bg-accent-400/10 hover:shadow-[0_0_24px_-6px_rgba(253,192,2,0.45)] sm:mt-10 sm:w-auto sm:px-7 md:text-base"
                >
                  {language === 'fr' ? 'Discutons de votre projet' : "Let's discuss your project"}
                  <ArrowRightIcon className="h-4 w-4" />
                </NavLink>
              </div>
            </div>
          </div>
        </div>

        {/* Galerie miniatures */}
        <div
          data-stagger
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-8 md:grid-cols-5"
        >
          {processSteps.map((item, index) => {
            const isActive = active === index
            return (
              <button
                key={`thumb-${item.image}`}
                type="button"
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                className={`group relative aspect-[16/10] overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isActive
                    ? 'border-brand-400/70 shadow-[0_0_28px_-8px_rgba(0,113,252,0.65)]'
                    : 'border-white/10 opacity-70 hover:opacity-100'
                }`}
                aria-label={language === 'fr' ? item.imageAlt : item.imageAltEn}
              >
                <OptimizedImage
                  src={item.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className={`pointer-events-none absolute inset-0 transition-colors ${
                    isActive ? 'bg-brand-500/10' : 'bg-[#050914]/35 group-hover:bg-[#050914]/15'
                  }`}
                  aria-hidden="true"
                />
              </button>
            )
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-10 bg-accent-400/50" />
          <svg className="h-4 w-4 text-accent-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2 L20 7 L20 17 L12 22 L4 17 L4 7 Z" />
          </svg>
          <span className="h-px w-10 bg-accent-400/50" />
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
