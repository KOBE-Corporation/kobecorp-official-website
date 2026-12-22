import type { Language } from '../utils/i18n'

export type TenantId = 'kobe' | 'freelance' | 'students' | 'opensource' | 'community'

export type LocalizedLabel = Record<Language, string>

export type TenantConfig = {
  id: TenantId
  /** Sous-domaine de `kobecorporation.com` ; `null` pour le site principal (www). */
  subdomain: string | null
  name: LocalizedLabel
  /** Publié en production. Tant que `false`, le site n'est accessible qu'en développement local. */
  live: boolean
  /** Programme de `siteContent.programmes` dont le site reprend le contenu. */
  programmeId?: 'freelances' | 'etudiants' | 'open-source' | 'networking'
  /** Valeur de `?type=` pour préremplir le formulaire de contact du site principal. */
  contactProjectType?: string
}
