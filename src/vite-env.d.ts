/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_SITE_VERIFICATION?: string
  readonly VITE_FACEBOOK_DOMAIN_VERIFICATION?: string
  readonly VITE_BING_SITE_VERIFICATION?: string
  readonly VITE_EMAILJS_PUBLIC_KEY?: string
  readonly VITE_EMAILJS_SERVICE_ID?: string
  readonly VITE_EMAILJS_CONTACT_TEMPLATE_ID?: string
  readonly VITE_EMAILJS_NEWSLETTER_TEMPLATE_ID?: string
  /** URL backend des stats écosystème (JSON `EcosystemStatsPayload`) */
  readonly VITE_ECOSYSTEM_STATS_URL?: string
  /** Identifiant Google Analytics 4 (ex. G-XXXXXXXXXX) — chargé uniquement après consentement */
  readonly VITE_GA_MEASUREMENT_ID?: string
  /** Dev uniquement : force le site affiché (`kobe`, `freelance`, `students`, `opensource`, `community`). Vide : détection par sous-domaine. */
  readonly VITE_DEV_TENANT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '*.webp' {
  const src: string
  export default src
}

declare module '*.avif' {
  const src: string
  export default src
}
