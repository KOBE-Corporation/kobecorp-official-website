import { useLanguage } from '../../contexts/LanguageContext'
import { techLogoUrl, techStackItems } from '../../data/techStack'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function StackChip({
  label,
  logoUrl,
  tone = 'default',
}: {
  label: string
  logoUrl: string
  tone?: 'default' | 'accent'
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 rounded-full border px-5 py-2.5 text-sm font-medium tracking-wide shadow-sm backdrop-blur-sm ${
        tone === 'accent'
          ? 'border-accent-400/30 bg-accent-400/10 text-neutral-800'
          : 'border-brand-100 bg-white text-neutral-700'
      }`}
    >
      <img
        src={logoUrl}
        alt=""
        width={20}
        height={20}
        loading="lazy"
        decoding="async"
        className="h-5 w-5 shrink-0 object-contain"
        aria-hidden="true"
      />
      {label}
    </span>
  )
}

function StackMarquee() {
  const { t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 })
  const loop = [...techStackItems, ...techStackItems]
  const reverseLoop = [...techStackItems].reverse()
  const reverse = [...reverseLoop, ...reverseLoop]

  return (
    <section
      id="stack"
      ref={elementRef}
      className="section-band section-band-paper relative overflow-hidden bg-white py-16 md:py-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,113,252,0.06),transparent_55%)]"
        aria-hidden="true"
      />

      <div
        className={`relative mx-auto mb-10 max-w-7xl px-4 text-center transition-all duration-700 sm:px-6 lg:px-8 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-600">
          {t('home.stack.eyebrow')}
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl font-display text-2xl text-ink md:text-3xl">
          {t('home.stack.title')}
        </h2>
      </div>

      <div className="relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-28"
          aria-hidden="true"
        />

        <div className="stack-marquee-track flex w-max gap-4 py-2" aria-hidden="true">
          {loop.map((item, index) => (
            <StackChip
              key={`${item.label}-${index}`}
              label={item.label}
              logoUrl={techLogoUrl(item)}
            />
          ))}
        </div>

        <div
          className="stack-marquee-track stack-marquee-track--reverse mt-4 flex w-max gap-4 py-2"
          aria-hidden="true"
        >
          {reverse.map((item, index) => (
            <StackChip
              key={`rev-${item.label}-${index}`}
              label={item.label}
              logoUrl={techLogoUrl(item)}
              tone="accent"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StackMarquee
