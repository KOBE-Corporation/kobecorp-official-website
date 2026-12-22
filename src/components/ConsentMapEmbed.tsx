import { useState } from 'react'
import { ArrowTopRightOnSquareIcon, MapPinIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'
import { useCookies } from '../contexts/CookieContext'
import { useLanguage } from '../contexts/LanguageContext'

interface ConsentMapEmbedProps {
  embedUrl: string
  externalUrl: string
  title: string
  addressLabel?: string
}

export function ConsentMapEmbed({
  embedUrl,
  externalUrl,
  title,
  addressLabel,
}: ConsentMapEmbedProps) {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const { hasConsented, preferences, consentUpdatedAt, allowCategory } = useCookies()

  // Valable uniquement jusqu'à la prochaine modification des préférences cookies
  const currentStamp = consentUpdatedAt ?? 'unconsented'
  const [allowedOnceStamp, setAllowedOnceStamp] = useState<string | null>(null)
  const isAllowedForView = allowedOnceStamp === currentStamp
  const canRenderIframe = (hasConsented && preferences.preferences) || isAllowedForView

  if (canRenderIframe) {
    return (
      <iframe
        src={embedUrl}
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        sandbox="allow-scripts allow-same-origin allow-popups"
        title={title}
        className="h-[320px] w-full rounded-[1.35rem] md:h-[400px]"
      />
    )
  }

  return (
    <div className="relative flex h-[320px] w-full flex-col items-center justify-center overflow-hidden rounded-[1.35rem] bg-[#060D1D] px-6 py-8 text-center text-white md:h-[400px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl"
      />

      <div className="relative flex max-w-md flex-col items-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-brand-500/15 text-accent-400">
          <MapPinIcon className="h-6 w-6" />
        </span>

        <p className="mt-4 font-display text-lg font-semibold text-white sm:text-xl">
          {fr ? 'Carte interactive protégée' : 'Protected interactive map'}
        </p>

        {addressLabel && (
          <p className="mt-1 text-xs font-medium text-accent-400/90">{addressLabel}</p>
        )}

        <p className="mt-2.5 text-xs leading-relaxed text-white/65 sm:text-sm">
          {fr
            ? 'Le chargement de Google Maps transmet votre adresse IP à Google et peut déposer des cookies tiers. Activez la carte uniquement si vous le souhaitez.'
            : 'Loading Google Maps shares your IP address with Google and may set third-party cookies. Enable the map only if you wish.'}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setAllowedOnceStamp(currentStamp)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-accent-400 px-4 py-2 text-xs font-semibold text-ink transition hover:bg-accent-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60 sm:text-sm"
          >
            {fr ? 'Afficher la carte' : 'Load map once'}
          </button>
          <button
            type="button"
            onClick={() => allowCategory('preferences')}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition hover:border-white/35 hover:bg-white/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60 sm:text-sm"
          >
            <ShieldCheckIcon className="h-4 w-4 text-accent-400" />
            {fr ? 'Toujours autoriser' : 'Always allow'}
          </button>
        </div>

        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white/60 transition hover:text-accent-400"
        >
          {fr ? 'Ouvrir dans Google Maps' : 'Open in Google Maps'}
          <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  )
}
