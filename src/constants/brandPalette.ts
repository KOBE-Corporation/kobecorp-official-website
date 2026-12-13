/**
 * Palette identité visuelle KOBE — source : charte documentaire
 * (pied de page contrat / en-tête officiel — rayures + filet bleu + icônes or).
 *
 * Extraite pixel par pixel le 2026-12-03. Ne pas confondre avec l’ancienne
 * palette logo 2026 (#0b5cff / #c9a227) encore active dans tailwind.config.js
 * tant que la migration n’est pas lancée.
 *
 * Référence visuelle : assets/image brand footer (Bee SM / document confidentiel).
 */

/** Bleu principal — filet horizontal + rayures diagonales */
export const BRAND_BLUE = '#2FA0D9' as const
/** Variante filet (anti-alias / rendu aplati) */
export const BRAND_BLUE_LINE = '#4BA4D0' as const
/** Bleu clair (liserés / fonds légers) */
export const BRAND_BLUE_SOFT = '#8CC9E5' as const

/** Or principal — icônes + rayures diagonales */
export const BRAND_GOLD = '#DFA21C' as const
/** Or un peu plus chaud (détail icône) */
export const BRAND_GOLD_RICH = '#E1A01E' as const

/** Noir — carrés d’icônes + barre de bas de page */
export const BRAND_BLACK = '#000000' as const
/** Blanc — fond document + texte sur barre noire */
export const BRAND_WHITE = '#FFFFFF' as const

/** Gris texte secondaire (valeurs contact) */
export const BRAND_GREY = '#484848' as const
/** Gris moyen (labels / métadonnées) */
export const BRAND_GREY_MUTED = '#7D7D7D' as const

/** Palette complète — usage design tokens / migration Tailwind */
export const BRAND_PALETTE = {
  blue: {
    primary: BRAND_BLUE,
    line: BRAND_BLUE_LINE,
    soft: BRAND_BLUE_SOFT,
  },
  gold: {
    primary: BRAND_GOLD,
    rich: BRAND_GOLD_RICH,
  },
  neutral: {
    black: BRAND_BLACK,
    white: BRAND_WHITE,
    grey: BRAND_GREY,
    greyMuted: BRAND_GREY_MUTED,
  },
} as const

export type BrandPalette = typeof BRAND_PALETTE

/**
 * Palette digitale alignée sur la mascotte — validée le 2026-12-10.
 * Appliquée via tailwind.config.js (brand / accent / night).
 * Voir docs/brand/PALETTE-PROPOSITION.md
 */
export const MASCOT_PALETTE_PROPOSAL = {
  blue: {
    primary: '#0071FC',
    deep: '#0048DC',
    night: '#022D8F',
    glow: '#1FC3FB',
    cyan: '#01CBFD',
  },
  yellow: {
    primary: '#FDC002',
    light: '#FDCF02',
    shade: '#F6A002',
    onLight: '#8A6A00',
  },
  dark: {
    bg: '#050914',
    surface: '#0D1B30',
    black: '#000000',
    uiBlack: '#0A0A0A',
    text: '#F3F6FA',
    textMuted: '#AAB8CA',
  },
  light: {
    bg: '#FFFFFF',
    surface: '#F5F7FA',
    text: '#171717',
    textMuted: '#484848',
    white: '#FFFFFF',
  },
} as const
