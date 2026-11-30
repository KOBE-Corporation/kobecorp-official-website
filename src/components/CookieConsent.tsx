import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  AdjustmentsHorizontalIcon,
  CheckIcon,
  ShieldCheckIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { useCookies } from '../contexts/CookieContext'
import type { CookiePreferences } from '../contexts/CookieContext'
import { useLanguage } from '../contexts/LanguageContext'
import { useLocalizedPath } from '../hooks/useLocalizedPath'
import { BRAND_LOGO_FULL_PATH } from '../constants/brand'

function CookieConsent() {
  const { language } = useLanguage()
  const lp = useLocalizedPath()
  const {
    showBanner,
    preferences,
    settingsMode,
    acceptAll,
    rejectAll,
    savePreferences,
    closeSettings,
  } = useCookies()
  const [showDetails, setShowDetails] = useState(false)
  const [tempPreferences, setTempPreferences] = useState<CookiePreferences>(preferences)

  useEffect(() => {
    if (!showBanner) return
    setTempPreferences(preferences)
    setShowDetails(settingsMode)
  }, [showBanner, settingsMode, preferences])

  if (!showBanner) return null

  const handleSave = () => {
    savePreferences(tempPreferences)
  }

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === 'necessary') return
    setTempPreferences((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const cookieOptions: Array<{
    key: keyof CookiePreferences
    title: string
    description: string
    locked?: boolean
  }> = [
    {
      key: 'necessary',
      title: language === 'fr' ? 'Essentiels' : 'Essential',
      description:
        language === 'fr'
          ? 'Indispensables au fonctionnement du site.'
          : 'Required for the website to work.',
      locked: true,
    },
    {
      key: 'preferences',
      title: language === 'fr' ? 'Préférences' : 'Preferences',
      description:
        language === 'fr'
          ? 'Mémorisent vos choix (ex. langue).'
          : 'Remember choices such as language.',
    },
    {
      key: 'analytics',
      title: language === 'fr' ? 'Mesure d’audience' : 'Analytics',
      description:
        language === 'fr'
          ? 'Nous aident à améliorer le site.'
          : 'Help us improve the website.',
    },
    {
      key: 'marketing',
      title: language === 'fr' ? 'Marketing' : 'Marketing',
      description:
        language === 'fr'
          ? 'Mesurent l’efficacité de nos campagnes.'
          : 'Measure campaign performance.',
    },
  ]

  const fr = language === 'fr'

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex justify-center p-3 sm:justify-end sm:p-5">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-title"
        aria-describedby="cookie-desc"
        className={`pointer-events-auto relative w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white text-ink shadow-[0_20px_60px_-24px_rgba(11,92,255,0.35)] animate-slide-up ${
          showDetails ? 'max-w-2xl' : 'max-w-md'
        }`}
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-brand-400 to-accent-500" />
        <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-brand-500/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 left-0 h-28 w-28 rounded-full bg-accent-500/15 blur-2xl" />

        <div className="relative">
          <div className="flex items-center justify-between gap-3 border-b border-neutral-100 px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={BRAND_LOGO_FULL_PATH}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 rounded-lg object-cover ring-1 ring-neutral-200"
              />
              <div className="min-w-0">
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-600">
                  {fr ? 'Confidentialité' : 'Privacy'}
                </p>
                <p className="truncate text-xs text-neutral-500">KOBE Corporation</p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeSettings}
              className="rounded-full p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
              aria-label={fr ? 'Fermer' : 'Close'}
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
          </div>

          {!showDetails ? (
            <div className="p-4 sm:p-5">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-100">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                {fr ? 'Vos données, votre choix' : 'Your data, your choice'}
              </div>
              <h3 id="cookie-title" className="font-display text-xl font-semibold leading-snug tracking-tight text-ink sm:text-2xl">
                {fr ? 'On utilise quelques cookies.' : 'We use a few cookies.'}
              </h3>
              <p id="cookie-desc" className="mt-2 text-sm leading-relaxed text-neutral-600">
                {fr
                  ? 'Pour mémoriser vos préférences et comprendre ce qui fonctionne. Vous pouvez tout accepter, limiter aux essentiels, ou choisir en détail.'
                  : 'To remember preferences and understand what works. Accept all, keep essentials only, or choose in detail.'}{' '}
                <NavLink
                  to={lp('/privacy')}
                  className="font-semibold text-brand-600 underline-offset-2 hover:underline"
                >
                  {fr ? 'Politique de confidentialité' : 'Privacy policy'}
                </NavLink>
              </p>

              <div className="mt-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand-600 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
                >
                  <CheckIcon className="h-4 w-4" />
                  {fr ? 'Tout accepter' : 'Accept all'}
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setShowDetails(true)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-2.5 text-xs font-semibold text-neutral-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
                  >
                    <AdjustmentsHorizontalIcon className="h-4 w-4" />
                    {fr ? 'Personnaliser' : 'Customize'}
                  </button>
                  <button
                    type="button"
                    onClick={rejectAll}
                    className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-xs font-semibold text-neutral-600 transition hover:border-neutral-300 hover:bg-neutral-100 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
                  >
                    {fr ? 'Essentiels seulement' : 'Essential only'}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 sm:p-5">
              <h3 id="cookie-title" className="font-display text-lg font-semibold text-ink sm:text-xl">
                {fr ? 'Préférences cookies' : 'Cookie preferences'}
              </h3>
              <p id="cookie-desc" className="mt-1 text-sm text-neutral-600">
                {fr
                  ? 'Activez uniquement les catégories qui vous conviennent.'
                  : 'Enable only the categories that work for you.'}
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {cookieOptions.map((option) => {
                  const enabled = option.locked || tempPreferences[option.key]

                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => togglePreference(option.key)}
                      disabled={option.locked}
                      aria-pressed={enabled}
                      className={`flex min-h-[92px] items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
                        enabled
                          ? 'border-brand-300 bg-brand-50/80'
                          : 'border-neutral-200 bg-neutral-50 hover:border-neutral-300 hover:bg-white'
                      } ${option.locked ? 'cursor-default opacity-95' : ''}`}
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-ink">{option.title}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-neutral-500">
                          {option.description}
                        </span>
                        {option.locked && (
                          <span className="mt-2 inline-block rounded-full bg-accent-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-700">
                            {fr ? 'Toujours actifs' : 'Always on'}
                          </span>
                        )}
                      </span>
                      <span
                        className={`relative mt-0.5 h-6 w-11 flex-none rounded-full transition-colors ${
                          enabled ? 'bg-brand-500' : 'bg-neutral-300'
                        }`}
                        aria-hidden
                      >
                        <span
                          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
                            enabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowDetails(false)}
                  className="px-2 py-2 text-xs font-semibold text-neutral-500 transition hover:text-brand-600"
                >
                  {fr ? 'Retour' : 'Back'}
                </button>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={rejectAll}
                    className="rounded-full border border-neutral-200 px-3 py-2 text-xs font-semibold text-neutral-600 transition hover:bg-neutral-50"
                  >
                    {fr ? 'Essentiels' : 'Essential'}
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
                  >
                    <CheckIcon className="h-4 w-4" />
                    {fr ? 'Enregistrer' : 'Save choices'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CookieConsent
