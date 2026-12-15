import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { Button } from '../ui/Button'
import { HexField } from './HexField'

function CTASection() {
  const { language, t } = useLanguage()
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.15 })

  return (
    <section
      id="cta"
      ref={elementRef}
      className="section-band section-band-cta relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 opacity-45" aria-hidden="true">
        <HexField density="lite" idPrefix="cta-hex" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_50%,rgba(0,113,252,0.4),transparent_45%),radial-gradient(ellipse_at_100%_80%,rgba(253,192,2,0.2),transparent_40%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div
          className={`grid items-center gap-12 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md md:grid-cols-12 md:gap-8 md:p-12 lg:p-16 transition-all duration-1000 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-400">
              KOBE · Legacy
            </p>
            <h2 className="mt-5 font-display text-3xl leading-tight text-white md:text-5xl lg:text-6xl">
              {t('home.cta.title')}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              {t('home.cta.text')}
            </p>
            <div className="mt-10">
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                className="btn-premium !px-10 !py-4 !text-base"
                icon={<ArrowRightIcon className="h-5 w-5" />}
                iconPosition="right"
              >
                {t('home.cta.button')}
              </Button>
            </div>
          </div>

          <div className="relative md:col-span-5">
            <div
              className="pointer-events-none absolute -inset-6 rounded-full bg-brand-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-brand-600/40 via-[#022D8F]/60 to-[#050914] p-8 md:p-10">
              <p className="font-display text-6xl leading-none text-white/15 md:text-7xl">01</p>
              <p className="mt-6 font-display text-2xl text-white md:text-3xl">
                {language === 'fr' ? 'Un partenaire, un héritage.' : 'One partner, one legacy.'}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">
                {language === 'fr'
                  ? 'De la première conversation à la mise en production — et bien après.'
                  : 'From the first conversation to production — and long after.'}
              </p>
              <div
                className="mt-8 h-px w-full bg-gradient-to-r from-accent-400/80 via-brand-400/40 to-transparent"
                aria-hidden="true"
              />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-brand-300">
                Build Your Own Legacy
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection
