import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { Button } from '../ui/Button'

function CTASection() {
  const { t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 })

  return (
    <section ref={elementRef}>
      <div
        className={`relative mx-auto max-w-4xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-night-bg px-8 py-12 text-center shadow-[0_28px_70px_-40px_rgba(0,113,252,0.55)] md:px-14 md:py-16 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        } transition-all duration-1000 ease-out`}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(0,113,252,0.28),transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(253,192,2,0.16),transparent_40%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-16 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full border border-brand-400/20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-10 bottom-6 h-28 w-28 rounded-2xl border border-accent-400/15"
          aria-hidden="true"
        />

        <p className="relative mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-accent-400">
          KOBE · Legacy
        </p>
        <h2 className="relative mb-5 font-display text-3xl text-white md:text-4xl">
          {t('home.cta.title')}
        </h2>
        <p className="relative mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
          {t('home.cta.text')}
        </p>

        <div className="relative flex justify-center">
          <Button
            to="/contact"
            variant="primary"
            size="lg"
            className="btn-premium"
            icon={<ArrowRightIcon className="h-5 w-5" />}
            iconPosition="right"
          >
            {t('home.cta.button')}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CTASection
