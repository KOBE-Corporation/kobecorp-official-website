import { useLanguage } from '../../contexts/LanguageContext'
import { partners, type Partner } from '../../data/partners'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function PartnerChip({ partner }: { partner: Partner }) {
  return (
    <img
      src={partner.logoUrl}
      alt={partner.name}
      title={partner.name}
      width={336}
      height={120}
      loading="lazy"
      decoding="async"
      className="h-12 w-auto max-w-[10rem] shrink-0 object-contain opacity-90 sm:h-16 sm:max-w-[16rem] md:h-[7.5rem] md:max-w-[24rem]"
    />
  )
}

function PartnersSection() {
  const { t } = useLanguage()
  const { elementRef } = useScrollAnimation({ threshold: 0.1 })
  const loop = [...partners, ...partners, ...partners]

  return (
    <section
      id="partners"
      ref={elementRef}
      className="section-band section-band-paper relative overflow-hidden bg-white py-16 md:py-20"
    >
      <div
        data-home-header
        className="relative mx-auto mb-10 max-w-7xl px-4 text-center sm:px-6 lg:px-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-600">
          {t('home.partners.eyebrow')}
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl font-display text-2xl text-ink md:text-3xl">
          {t('home.partners.title')}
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

        <div className="stack-marquee-track flex w-max max-w-none gap-4 py-2" aria-hidden="true">
          {loop.map((item, index) => (
            <PartnerChip key={`${item.id}-${index}`} partner={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PartnersSection
