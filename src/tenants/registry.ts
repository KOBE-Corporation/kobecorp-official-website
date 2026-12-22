import type { TenantConfig, TenantId } from './types'

export const TENANTS: Record<TenantId, TenantConfig> = {
  kobe: {
    id: 'kobe',
    subdomain: null,
    name: { fr: 'KOBE Corporation', en: 'KOBE Corporation' },
    live: true,
  },
  freelance: {
    id: 'freelance',
    subdomain: 'freelance',
    name: { fr: 'KOBE Freelance', en: 'KOBE Freelance' },
    live: false,
    programmeId: 'freelances',
    contactProjectType: 'other',
  },
  students: {
    id: 'students',
    subdomain: 'students',
    name: { fr: 'KOBE Étudiants', en: 'KOBE Students' },
    live: false,
    programmeId: 'etudiants',
    contactProjectType: 'other',
  },
  opensource: {
    id: 'opensource',
    subdomain: 'opensource',
    name: { fr: 'KOBE Open Source', en: 'KOBE Open Source' },
    live: false,
    programmeId: 'open-source',
    contactProjectType: 'other',
  },
  community: {
    id: 'community',
    subdomain: 'community',
    name: { fr: 'KOBE Communauté', en: 'KOBE Community' },
    live: false,
    programmeId: 'networking',
    contactProjectType: 'other',
  },
}

export const PROGRAMME_TO_TENANT: Record<string, TenantId> = {
  freelances: 'freelance',
  etudiants: 'students',
  'open-source': 'opensource',
  networking: 'community',
}
