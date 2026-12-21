/** Assets brand KOBE Corporation — logo bleu/or 2026 + OG Meta
 *
 * Priorité : logo AVEC fond (full). Favicon = symbole seul (/logo/icon.png → /favicon.png).
 */

/** Logo avec fond noir — usage officiel prioritaire (UI, favicon, header/footer) */
export const BRAND_LOGO_FULL_PATH = '/logo/full.png'

/** Logo transparent — usages spécifiques uniquement */
export const BRAND_LOGO_NBG_PATH = '/logo/nbg.png'

/** Favicon navigateur (dérivé du logo full) */
export const BRAND_FAVICON_PATH = '/favicon.png'

/** Symbole seul en 512px — grands affichages (généré par scripts/generate-seo-assets.mjs) */
export const BRAND_SYMBOL_512_PATH = '/logo/icon-512.png'

/** Mascotte abeille officielle — Hero et moments de marque */
export const BRAND_MASCOT_PATH = '/assets/brand/kobe-bee-mascot-original.png'

/**
 * Animation d'accueil de la mascotte (10 s, WebM VP9 avec alpha, 576px).
 * Commence et finit sur la pose de BRAND_MASCOT_PATH. Source : assets-src/bee-hero-welcome-source.mp4 (fond magenta détouré).
 */
/** Mascotte « écosystème talent » (toque + laptop) — page Programmes, source : assets-src/bee-ecosystem-magenta.jpg */
export const BRAND_MASCOT_ECOSYSTEM_PATH = '/assets/brand/kobe-bee-ecosystem.png'
/** Mascottes des pages internes — sources : assets-src/bee-<page>-magenta.jpg, détourées par scripts/key-magenta.mjs */
export const BRAND_MASCOT_SERVICES_PATH = '/assets/brand/kobe-bee-services.png'
export const BRAND_MASCOT_ABOUT_PATH = '/assets/brand/kobe-bee-about.png'
export const BRAND_MASCOT_CONTACT_PATH = '/assets/brand/kobe-bee-contact.png'
export const BRAND_MASCOT_PORTFOLIO_PATH = '/assets/brand/kobe-bee-portfolio.png'
export const BRAND_MASCOT_404_PATH = '/assets/brand/kobe-bee-404.png'

export const BRAND_MASCOT_WELCOME_WEBM_PATH = '/assets/brand/hero/bee-welcome.webm'

/** Mascotte animée (danse en boucle, 320px, fond blanc) — loader et splash. Source : assets-src/bee-dance-source.mp4 */
export const BRAND_MASCOT_LOADER_WEBM_PATH = '/assets/brand/loader/bee-dance.webm'
export const BRAND_MASCOT_LOADER_MP4_PATH = '/assets/brand/loader/bee-dance.mp4'
export const BRAND_MASCOT_LOADER_POSTER_PATH = '/assets/brand/loader/bee-dance-poster.webp'

/** Visuel Mission — interface tech / Afrique (Home) */
export const BRAND_MISSION_IMAGE_PATH = '/assets/brand/mission-africa-tech.jpg'

/** Visuel Expertises — hub 3D connecté (Home) */
export const BRAND_SERVICES_HUB_PATH = '/assets/brand/kobe-services-hub.jpg'

/** Alias UI / schema : logo officiel avec fond */
export const BRAND_IMAGE_PATH = BRAND_LOGO_FULL_PATH
export const BRAND_IMAGE_URL = `https://www.kobecorporation.com${BRAND_LOGO_FULL_PATH}`
export const BRAND_LOGO_FULL_URL = `https://www.kobecorporation.com${BRAND_LOGO_FULL_PATH}`
export const BRAND_LOGO_NBG_URL = `https://www.kobecorporation.com${BRAND_LOGO_NBG_PATH}`

/** Image Open Graph / Twitter / LinkedIn (1200×630 — format recommandé Meta) */
export const OG_IMAGE_PATH = '/og-image.png'
export const OG_IMAGE_URL = `https://www.kobecorporation.com${OG_IMAGE_PATH}`
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
export const OG_IMAGE_TYPE = 'image/png'

export const SITE_BASE_URL = 'https://www.kobecorporation.com'

/** URLs publiques stables pour téléchargement / référence presse */
export const BRAND_LOGO_PUBLIC_ROUTES = {
  full: '/logo/full',
  nbg: '/logo/nbg',
} as const
