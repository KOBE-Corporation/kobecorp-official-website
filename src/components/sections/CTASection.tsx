import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { Button } from '../ui/Button'

function CTASection() {
  const { language, t } = useLanguage()
  const { elementRef } = useScrollAnimation({ threshold: 0.15 })

  return (
    <section
      id="cta"
      ref={elementRef}
      className="section-band relative"
    >
      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-2 sm:px-6 md:pb-28 md:pt-2 lg:px-8">
        <div
          data-home-panel
          className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md sm:gap-10 sm:p-8 md:grid-cols-12 md:gap-8 md:p-12 lg:p-16"
        >
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-400">
              KOBE · Legacy
            </p>
            <h2 className="mt-4 text-balance font-display text-[1.75rem] leading-tight text-white sm:mt-5 sm:text-3xl md:text-5xl lg:text-6xl">
              {t('home.cta.title')}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:mt-6 md:text-lg">
              {t('home.cta.text')}
            </p>
            <div className="mt-7 sm:mt-10">
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                className="btn-premium w-full justify-center whitespace-nowrap !border-0 !bg-accent-400 !px-5 !py-3.5 !text-sm !text-ink shadow-[0_14px_36px_-12px_rgba(253,192,2,0.65)] hover:!bg-accent-300 hover:!shadow-[0_18px_40px_-12px_rgba(253,192,2,0.75)] sm:w-auto sm:!px-10 sm:!py-4 sm:!text-base"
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
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-brand-600/40 via-[#022D8F]/60 to-[#050914] p-6 md:p-10">
              <p className="font-display text-6xl leading-none text-white/15 md:text-7xl">01</p>
              <p className="mt-5 font-display text-xl text-white sm:mt-6 sm:text-2xl md:text-3xl">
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
