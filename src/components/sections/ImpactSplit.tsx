import { NavLink } from 'react-router-dom'
import {
  ArrowRightIcon,
  GlobeAltIcon,
  RocketLaunchIcon,
  SparklesIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { HexField } from './HexField'

const METRICS = [
  { key: 'talents' as const, Icon: UserGroupIcon },
  { key: 'projects' as const, Icon: RocketLaunchIcon },
  { key: 'continent' as const, Icon: GlobeAltIcon },
  { key: 'legacy' as const, Icon: SparklesIcon },
]

/** Visuel léger (SVG) — placeholder jusqu’à une image photo/AI */
function ImpactVisual() {
  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div
        className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_40%,rgba(0,113,252,0.12),transparent_60%),radial-gradient(ellipse_at_80%_80%,rgba(253,192,2,0.14),transparent_50%)]"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 720 320"
        className="relative z-10 h-auto w-full"
        role="img"
        aria-label="Afrique connectée — réseau d’impact KOBE"
      >
        <defs>
          <linearGradient id="impact-africa" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0071FC" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1FC3FB" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="impact-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FDC002" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#FDC002" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FDC002" stopOpacity="0.2" />
          </linearGradient>
          <filter id="impact-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Courbe or bas-droite */}
        <path
          d="M420 280 C520 250 620 220 690 160"
          fill="none"
          stroke="url(#impact-gold)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Silhouette Afrique simplifiée (stylisée) */}
        <path
          d="M340 48
             C368 52 392 70 402 98
             C412 128 408 152 398 172
             C390 190 392 210 404 228
             C418 250 410 268 388 274
             C360 282 340 270 328 250
             C316 268 292 278 268 268
             C248 260 240 240 246 220
             C236 230 216 232 200 218
             C184 204 186 180 198 164
             C186 150 180 128 188 108
             C196 86 220 72 248 68
             C270 52 304 44 340 48 Z"
          fill="url(#impact-africa)"
          opacity="0.88"
          filter="url(#impact-glow)"
        />

        {/* Nœuds réseau */}
        {[
          [300, 100],
          [340, 130],
          [310, 170],
          [360, 190],
          [280, 210],
          [330, 230],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="4.5" fill="#FDC002" opacity="0.95" />
            <circle cx={x} cy={y} r="9" fill="#FDC002" opacity="0.2" />
          </g>
        ))}

        {/* Liens */}
        <path
          d="M300 100 L340 130 L310 170 L360 190 M340 130 L360 190 M310 170 L280 210 L330 230"
          fill="none"
          stroke="#F3F6FA"
          strokeWidth="1.5"
          strokeOpacity="0.75"
        />
      </svg>
    </div>
  )
}

function ImpactSplit() {
  const { language, t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.12 })
  const lp = useLocalizedPath()

  return (
    <section
      id="impact"
      ref={elementRef}
      className="relative overflow-hidden bg-[#F7FAFF]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden="true">
        <HexField density="lite" idPrefix="impact-hex" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,rgba(0,113,252,0.1),transparent_42%),radial-gradient(ellipse_at_90%_85%,rgba(253,192,2,0.12),transparent_40%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full border border-accent-400/25"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 md:py-28 lg:px-8">
        <div
          className={`mx-auto max-w-3xl transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="mb-4 flex flex-col items-center gap-2">
            <span className="h-px w-10 bg-accent-400" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-400">
              {t('home.impact.eyebrow')}
            </p>
          </div>

          <h2 className="font-display text-3xl leading-tight text-ink md:text-4xl lg:text-5xl">
            {t('home.impact.titleBefore')}{' '}
            <span className="bg-gradient-to-r from-accent-400 to-[#E8A800] bg-clip-text text-transparent">
              {t('home.impact.titleAccent1')}
            </span>{' '}
            {t('home.impact.titleMid')}{' '}
            <span className="bg-gradient-to-r from-accent-400 to-[#E8A800] bg-clip-text text-transparent">
              {t('home.impact.titleAccent2')}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
            {t('home.impact.text')}
          </p>
        </div>

        <div
          className={`relative mx-auto mt-16 max-w-5xl transition-all duration-700 md:mt-20 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
          style={{ transitionDelay: '120ms' }}
        >
          <div
            className="pointer-events-none absolute left-[12%] right-[12%] top-[1.65rem] hidden h-px bg-gradient-to-r from-transparent via-accent-400/70 to-transparent md:block"
            aria-hidden="true"
          />

          <ul className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-4">
            {METRICS.map(({ key, Icon }, index) => (
              <li
                key={key}
                className={`relative flex flex-col items-center text-center transition-all duration-500 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
                style={{ transitionDelay: `${160 + index * 80}ms` }}
              >
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-accent-400/70 bg-white text-ink shadow-[0_8px_24px_-12px_rgba(253,192,2,0.55)]">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <p className="mt-5 font-display text-3xl font-semibold text-ink md:text-4xl">
                  {t(`home.impact.items.${key}.value`)}
                </p>
                <p className="mt-2 text-sm font-medium text-neutral-600 md:text-[0.95rem]">
                  {t(`home.impact.items.${key}.label`)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Visuel de poids avant le CTA */}
        <div
          className={`mx-auto mt-14 max-w-3xl transition-all duration-700 md:mt-16 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
          style={{ transitionDelay: '280ms' }}
        >
          <ImpactVisual />
        </div>

        <div
          className={`mt-10 transition-all duration-700 md:mt-12 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
          style={{ transitionDelay: '360ms' }}
        >
          <NavLink
            to={lp('/about')}
            className="group inline-flex items-center gap-2 rounded-full border border-accent-400 bg-transparent px-7 py-3 text-sm font-semibold text-accent-400 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-400/10"
          >
            {language === 'fr' ? 'Découvrir notre impact' : 'Discover our impact'}
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </NavLink>
        </div>
      </div>
    </section>
  )
}

export default ImpactSplit
