import { useEffect, useId, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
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
import { getBrowserPrivacySignals } from '../utils/cookieStorage'
import { stripLocale } from '../utils/locale'

interface CookieConsentDialogProps {
  initialPreferences: CookiePreferences
  initialShowDetails: boolean
  hasConsented: boolean
  acceptAll: () => void
  rejectAll: () => void
  savePreferences: (prefs: CookiePreferences) => void
  closeSettings: () => void
}

function CookieConsentDialog({
  initialPreferences,
  initialShowDetails,
  hasConsented,
  acceptAll,
  rejectAll,
  savePreferences,
  closeSettings,
}: CookieConsentDialogProps) {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const localize = useLocalizedPath()
  const titleId = useId()
  const descId = useId()

  const [showDetails, setShowDetails] = useState(initialShowDetails)
  const [tempPreferences, setTempPreferences] = useState<CookiePreferences>(initialPreferences)
  const [{ gpc, dnt }] = useState(getBrowserPrivacySignals)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeSettings()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [closeSettings])

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === 'necessary') return
    setTempPreferences((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSave = () => {
    savePreferences(tempPreferences)
  }

  const cookieOptions: Array<{
    key: keyof CookiePreferences
    title: string
    description: string
    locked?: boolean
  }> = [
    {
      key: 'necessary',
      title: fr ? 'Essentiels' : 'Essential',
      description: fr
        ? 'Mémorisent votre choix de confidentialité (6 mois) et assurent la sécurité du site.'
        : 'Remember your privacy choice (6 months) and ensure website security.',
      locked: true,
    },
    {
      key: 'preferences',
      title: fr ? 'Préférences & contenus tiers' : 'Preferences & embeds',
      description: fr
        ? 'Mémorisent votre langue (FR/EN) et autorisent les cartes interactives Google Maps.'
        : 'Remember your language (FR/EN) and allow interactive Google Maps embeds.',
    },
    {
      key: 'analytics',
      title: fr ? 'Mesure d’audience' : 'Analytics',
      description: fr
        ? 'Statistiques de visite anonymisées (Google Analytics 4 avec IP anonymisée).'
        : 'Anonymized visit statistics (Google Analytics 4 with IP anonymization).',
    },
    {
      key: 'marketing',
      title: fr ? 'Marketing' : 'Marketing',
      description: fr
        ? 'Mesure l’efficacité de nos campagnes de communication externes.'
        : 'Measure the effectiveness of our external communication campaigns.',
    },
  ]

  const closeLabel = !hasConsented
    ? fr
      ? 'Continuer sans accepter (essentiels uniquement)'
      : 'Continue without accepting (essential only)'
    : fr
      ? 'Fermer les préférences de cookies'
      : 'Close cookie preferences'

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] p-3 sm:p-5 print:hidden">
      <div
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className={`pointer-events-auto relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#060C1A]/95 text-white shadow-[0_28px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl animate-slide-up ${
          showDetails ? 'mx-auto max-w-2xl' : 'sm:max-w-[27rem]'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-brand-500/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-12 h-28 w-44 rounded-full bg-accent-400/12 blur-3xl"
        />

        <div className="relative">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500/20 text-accent-400 ring-1 ring-white/15">
                <ShieldCheckIcon className="h-4 w-4" />
              </span>
              <span className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
                {fr ? 'Confidentialité & cookies' : 'Privacy & cookies'}
              </span>
            </div>
            <button
              type="button"
              onClick={closeSettings}
              title={closeLabel}
              aria-label={closeLabel}
              className="rounded-full p-1.5 text-white/55 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60"
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
          </div>

          {!showDetails ? (
            <div className="p-5 sm:p-6">
              <h2
                id={titleId}
                className="font-display text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl"
              >
                {fr ? 'Votre visite, vos règles.' : 'Your visit, your rules.'}
              </h2>
              <p id={descId} className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
                {fr
                  ? 'Nous n’activons aucun traceur non essentiel sans votre accord. Vous pouvez tout accepter, tout refuser ou choisir par catégorie.'
                  : 'We never enable non-essential trackers without your permission. You can accept all, reject all, or choose by category.'}{' '}
                <NavLink
                  to={localize('/privacy#cookies')}
                  className="font-semibold text-accent-400 underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60"
                >
                  {fr ? 'En savoir plus' : 'Learn more'}
                </NavLink>
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={rejectAll}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/20 bg-white/[0.06] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:border-white/35 hover:bg-white/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60 sm:text-sm"
                >
                  {fr ? 'Tout refuser' : 'Reject all'}
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-accent-400 px-3.5 py-2.5 text-xs font-semibold text-ink transition hover:bg-accent-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60 sm:text-sm"
                >
                  <CheckIcon className="h-4 w-4 stroke-[2.2]" />
                  {fr ? 'Tout accepter' : 'Accept all'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowDetails(true)}
                  className="col-span-2 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60"
                >
                  <AdjustmentsHorizontalIcon className="h-4 w-4 text-accent-400" />
                  {fr ? 'Personnaliser mes choix' : 'Customize my choices'}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 id={titleId} className="font-display text-lg font-semibold text-white sm:text-xl">
                    {fr ? 'Paramètres de confidentialité' : 'Privacy preferences'}
                  </h2>
                  <p id={descId} className="mt-1 text-xs text-white/60">
                    {fr
                      ? 'Votre choix est conservé 6 mois et modifiable à tout moment en bas de page.'
                      : 'Your choice is stored for 6 months and can be updated anytime from the footer.'}{' '}
                    <NavLink
                      to={localize('/privacy#cookies')}
                      onClick={() => {
                        if (hasConsented) closeSettings()
                      }}
                      className="font-semibold text-accent-400 underline-offset-4 hover:underline"
                    >
                      {fr ? 'Politique de confidentialité' : 'Privacy policy'}
                    </NavLink>
                  </p>
                </div>

                {(gpc || dnt) && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    {fr ? 'Signal GPC / DNT actif' : 'GPC / DNT signal active'}
                  </span>
                )}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {cookieOptions.map((option) => {
                  const enabled = Boolean(option.locked || tempPreferences[option.key])

                  return (
                    <button
                      key={option.key}
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() => togglePreference(option.key)}
                      disabled={option.locked}
                      className={`flex min-h-[92px] items-start justify-between gap-3 rounded-2xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60 ${
                        enabled
                          ? 'border-brand-400/45 bg-brand-500/15'
                          : 'border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.07]'
                      } ${option.locked ? 'cursor-default' : ''}`}
                    >
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
                          {option.title}
                          {option.locked && (
                            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                              {fr ? 'Requis' : 'Required'}
                            </span>
                          )}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-white/60">
                          {option.description}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`relative mt-0.5 h-6 w-11 flex-none rounded-full transition-colors ${
                          enabled ? 'bg-brand-500' : 'bg-white/15'
                        }`}
                      >
                        <span
                          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                            enabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  {!initialShowDetails && (
                    <button
                      type="button"
                      onClick={() => setShowDetails(false)}
                      className="rounded-xl px-3 py-2 text-xs font-semibold text-white/65 transition hover:bg-white/5 hover:text-white"
                    >
                      {fr ? 'Retour' : 'Back'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={rejectAll}
                    className="rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white/85 transition hover:border-white/30 hover:bg-white/[0.1]"
                  >
                    {fr ? 'Tout refuser' : 'Reject all'}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={acceptAll}
                    className="rounded-xl border border-white/20 bg-white/[0.08] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/[0.15]"
                  >
                    {fr ? 'Tout accepter' : 'Accept all'}
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-accent-400 px-4 py-2.5 text-xs font-semibold text-ink transition hover:bg-accent-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60 sm:text-sm"
                  >
                    <CheckIcon className="h-4 w-4 stroke-[2.2]" />
                    {fr ? 'Enregistrer mes choix' : 'Save my choices'}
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

function CookieConsent() {
  const location = useLocation()
  const {
    showBanner,
    preferences,
    hasConsented,
    consentUpdatedAt,
    settingsMode,
    acceptAll,
    rejectAll,
    savePreferences,
    closeSettings,
  } = useCookies()

  const isReadingPrivacyPolicy = stripLocale(location.pathname) === '/privacy'

  // Ne pas masquer la lecture de la politique de confidentialité tant que l'utilisateur n'a pas ouvert les réglages
  if (!showBanner || (isReadingPrivacyPolicy && !settingsMode)) return null

  return (
    <CookieConsentDialog
      key={`${settingsMode ? 'settings' : 'banner'}-${consentUpdatedAt ?? 'initial'}`}
      initialPreferences={preferences}
      initialShowDetails={settingsMode}
      hasConsented={hasConsented}
      acceptAll={acceptAll}
      rejectAll={rejectAll}
      savePreferences={savePreferences}
      closeSettings={closeSettings}
    />
  )
}

export default CookieConsent
