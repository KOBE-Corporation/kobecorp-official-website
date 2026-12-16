import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { partners, type Partner } from '../../data/partners'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function PartnerChip({ partner }: { partner: Partner }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span
        title={partner.name}
        className="inline-flex h-12 shrink-0 items-center rounded-full border border-neutral-200 bg-white px-4 text-sm font-semibold text-neutral-700 sm:h-16 sm:px-5 sm:text-base md:h-[4.5rem]"
      >
        {partner.name}
      </span>
    )
  }

  return (
    <img
      src={partner.logoUrl}
      alt={partner.name}
      title={partner.name}
      width={336}
      height={120}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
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
      className="section-band section-band-paper relative overflow-hidden bg-white py-12 md:py-20"
    >
      <div
        data-home-header
        className="relative mx-auto mb-7 max-w-7xl px-4 text-center sm:mb-10 sm:px-6 lg:px-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-600 sm:tracking-[0.35em]">
          {t('home.partners.eyebrow')}
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl text-balance font-display text-[1.35rem] text-ink sm:text-2xl md:text-3xl">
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
