import { NavLink } from 'react-router-dom'
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../contexts/LanguageContext'
import { useLocalizedPath } from '../../hooks/useLocalizedPath'
import { pricingPlans, type PricingPlan } from '../../data/pricingPlans'
import { ListMark } from './page/ListMark'
import { PageSection } from './page/PageSection'
import { Accent, SectionHeading } from './page/SectionHeading'

const FEATURE_LIMIT = 3
const PRICING_PAGE_URL = 'https://pricing.kobecorporation.com'

function PricingCard({ plan, t }: { plan: PricingPlan; t: (path: string) => string }) {
  const isNight = Boolean(plan.highlighted)
  const features = plan.features.slice(0, FEATURE_LIMIT)

  return (
    <li className="flex">
      <a
        href={PRICING_PAGE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative flex w-full flex-col overflow-hidden rounded-[1.75rem] border p-6 transition-[border-color,box-shadow] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2 sm:p-7 ${
          isNight
            ? 'border-white/[0.08] bg-[#0A1426] text-white shadow-[0_40px_90px_-40px_rgba(0,60,180,0.75)] hover:border-brand-400/40'
            : 'border-brand-100/90 bg-white shadow-[0_14px_36px_-24px_rgba(0,113,252,0.35)] hover:border-brand-200 hover:shadow-[0_22px_48px_-24px_rgba(0,113,252,0.5)]'
        }`}
      >
        {isNight && (
          <>
            <span
              className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.35),transparent_65%)]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent"
              aria-hidden="true"
            />
          </>
        )}

        <div className="relative flex items-start justify-between gap-3">
          <h3 className={`font-display text-2xl ${isNight ? 'text-white' : 'text-ink'}`}>
            {t(`pricing.plans.${plan.nameKey}`)}
          </h3>
          {isNight && (
            <span className="rounded-full bg-accent-400 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink">
              {t('pricing.goodDealLabel')}
            </span>
          )}
        </div>
        <p className={`relative mt-3 text-sm leading-relaxed ${isNight ? 'text-white/65' : 'text-neutral-600'}`}>
          {t(`pricing.plans.${plan.descriptionKey}`)}
        </p>

        <div className={`relative mt-6 border-y py-5 ${isNight ? 'border-white/[0.08]' : 'border-neutral-200'}`}>
          <p className={`text-xs line-through ${isNight ? 'text-white/35' : 'text-neutral-400'}`}>
            {t(`pricing.plans.${plan.strikethroughKey}`)} {t('pricing.annualPayment')}
          </p>
          <p className="mt-1 flex items-baseline gap-1.5">
            <span className={`font-display text-4xl tracking-tight ${isNight ? 'text-white' : 'text-brand-600'}`}>
              {plan.price} f
            </span>
            <span className={`text-sm ${isNight ? 'text-white/55' : 'text-neutral-500'}`}>/{t('pricing.perMonth')}</span>
          </p>
        </div>

        <p
          className={`relative mt-6 text-xs font-semibold uppercase tracking-[0.22em] ${
            isNight ? 'text-white/45' : 'text-neutral-500'
          }`}
        >
          {t('pricing.included')}
        </p>
        <ul className="relative mt-4 space-y-2.5">
          {features.map((feature) => (
            <li key={feature.text} className="flex items-start gap-2.5">
              <ListMark tone={isNight ? 'accent' : 'brand'} isNight={isNight} />
              <span
                className={`text-sm leading-snug ${
                  feature.bold ? (isNight ? 'font-semibold text-white' : 'font-semibold text-ink') : isNight ? 'text-white/80' : 'text-neutral-700'
                }`}
              >
                {t(`pricing.features.${feature.text}`)}
              </span>
            </li>
          ))}
        </ul>

        <span
          className={`relative mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold ${
            isNight ? 'text-accent-400' : 'text-brand-600'
          }`}
        >
          {t('pricing.redirectCta')}
          <ArrowTopRightOnSquareIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </a>
    </li>
  )
}

export function SaaSPricing() {
  const { t, language } = useLanguage()
  const fr = language === 'fr'
  const localize = useLocalizedPath()

  return (
    <PageSection id="forfait-saas" tone="white">
      <SectionHeading
        eyebrow={fr ? 'Tarifs' : 'Pricing'}
        title={
          fr ? (
            <>
              Nos forfaits <Accent>SaaS</Accent>
            </>
          ) : (
            <>
              Our <Accent>SaaS</Accent> plans
            </>
          )
        }
        description={t('pricing.sectionSubtitle')}
      />

      <ul data-stagger className="mx-auto mt-10 grid max-w-6xl items-stretch gap-5 md:mt-14 md:grid-cols-3 lg:gap-7">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} t={t} />
        ))}
      </ul>

      <p className="mx-auto mt-10 max-w-xl text-center text-sm leading-relaxed text-neutral-500">
        {t('pricing.redirectText')}{' '}
        <a
          href={PRICING_PAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-brand-600 underline-offset-4 hover:underline"
        >
          pricing.kobecorporation.com
        </a>
        <br />
        <NavLink
          to={localize('/contact?type=saas#form')}
          className="mt-2 inline-block font-semibold text-brand-600 underline-offset-4 hover:underline"
        >
          {fr ? 'Une question sur un forfait ? Écrivez-nous' : 'A question about a plan? Write to us'}
        </NavLink>
      </p>
    </PageSection>
  )
}
