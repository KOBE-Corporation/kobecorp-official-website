import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const IMPACT_KEYS = ['uptime', 'delivery', 'support', 'focus'] as const

function ImpactSplit() {
  const { t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.12 })

  return (
    <section
      id="impact"
      ref={elementRef}
      className="section-band relative overflow-hidden"
    >
      <div className="grid lg:grid-cols-2">
        {/* Panneau clair */}
        <div className="relative bg-[#F7FAFF] px-6 py-20 sm:px-10 md:py-28 lg:px-14 xl:px-20">
          <div
            className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-brand-400/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className={`relative max-w-xl transition-all duration-700 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
              {t('home.impact.eyebrow')}
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink md:text-4xl lg:text-5xl">
              {t('home.impact.title')}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-600 md:text-lg">
              {t('home.impact.text')}
            </p>
          </div>

          <div className="relative mt-14 grid gap-6 sm:grid-cols-2">
            {IMPACT_KEYS.map((key, index) => (
              <div
                key={key}
                className={`group rounded-3xl border border-brand-100/80 bg-white/90 p-6 shadow-[0_18px_40px_-32px_rgba(0,113,252,0.35)] transition-all duration-500 hover:-translate-y-1 hover:border-brand-300 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${120 + index * 80}ms` }}
              >
                <p className="font-display text-3xl text-brand-600 md:text-4xl">
                  {t(`home.impact.items.${key}.value`)}
                </p>
                <p className="mt-2 text-sm font-medium text-neutral-600">
                  {t(`home.impact.items.${key}.label`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Panneau clair — continuité frost avant Programmes */}
        <div className="relative flex min-h-[420px] items-center overflow-hidden bg-white px-6 py-20 sm:px-10 md:py-28 lg:px-14 xl:px-20">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(0,113,252,0.08),transparent_45%),radial-gradient(ellipse_at_20%_90%,rgba(253,192,2,0.06),transparent_40%)]"
            aria-hidden="true"
          />
          <div
            className="impact-orbit pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-100 md:h-[420px] md:w-[420px]"
            aria-hidden="true"
          />
          <div
            className="impact-orbit impact-orbit--slow pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-200/80 md:h-[280px] md:w-[280px]"
            aria-hidden="true"
          />

          <div
            className={`relative z-10 max-w-md transition-all duration-1000 delay-150 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
            }`}
          >
            <p className="font-display text-5xl leading-none text-ink md:text-7xl">KOBE</p>
            <p className="mt-6 font-display text-2xl leading-snug text-ink md:text-3xl">
              Build Your Own Legacy
            </p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 md:text-base">
              Software · Cloud · Craft
            </p>
            <div className="mt-10 flex gap-2">
              <span className="h-1 w-10 rounded-full bg-brand-500" />
              <span className="h-1 w-6 rounded-full bg-accent-400" />
              <span className="h-1 w-3 rounded-full bg-brand-200" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ImpactSplit
