import { TENANTS } from './registry'
import type { TenantConfig, TenantId } from './types'

const ROOT_DOMAIN = 'kobecorporation.com'
const MAIN_SITE_ORIGIN = 'https://www.kobecorporation.com'

function isTenantId(value: string | undefined | null): value is TenantId {
  return Boolean(value) && Object.prototype.hasOwnProperty.call(TENANTS, value as string)
}

function findBySubdomain(subdomain: string): TenantConfig | undefined {
  return Object.values(TENANTS).find((tenant) => tenant.subdomain === subdomain)
}

/** Le site est-il atteignable dans l'environnement courant (toujours en dev, sinon seulement si publié) ? */
export function isTenantReachable(id: TenantId): boolean {
  return import.meta.env.DEV || TENANTS[id].live
}

/**
 * Site à afficher :
 * 1. en dev uniquement, `VITE_DEV_TENANT` (fichier `.env`) force un site ;
 * 2. sinon le sous-domaine (`freelance.localhost:5173`, `freelance.kobecorporation.com`) ;
 * 3. sinon, ou si le site n'est pas publié, le site principal.
 * En production, seule l'adresse décide : `VITE_DEV_TENANT` est ignorée.
 */
export function resolveTenant(hostname = typeof window !== 'undefined' ? window.location.hostname : ''): TenantConfig {
  if (import.meta.env.DEV) {
    const forced = import.meta.env.VITE_DEV_TENANT?.trim()
    if (isTenantId(forced)) return TENANTS[forced]
    if (forced) {
      console.warn(
        `[tenant] VITE_DEV_TENANT="${forced}" inconnu. Valeurs possibles : ${Object.keys(TENANTS).join(', ')}`,
      )
    }
  }

  const host = hostname.toLowerCase()
  const match = host.match(/^([a-z0-9-]+)\.(?:localhost|kobecorporation\.com)$/)
  const tenant = match ? findBySubdomain(match[1]) : undefined
  if (tenant && isTenantReachable(tenant.id)) return tenant

  return TENANTS.kobe
}

export const currentTenant = resolveTenant()

/**
 * URL absolue d'un site KOBE.
 * En dev : `http://<sous-domaine>.localhost:<port>` ; en production : `https://<sous-domaine>.kobecorporation.com`.
 */
export function getTenantUrl(id: TenantId, path = ''): string {
  const { subdomain } = TENANTS[id]
  const suffix = path && !path.startsWith('/') ? `/${path}` : path

  if (import.meta.env.DEV && typeof window !== 'undefined') {
    const { protocol, port } = window.location
    const host = subdomain ? `${subdomain}.localhost` : 'localhost'
    return `${protocol}//${host}${port ? `:${port}` : ''}${suffix}`
  }

  return `${subdomain ? `https://${subdomain}.${ROOT_DOMAIN}` : MAIN_SITE_ORIGIN}${suffix}`
}
