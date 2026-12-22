import localPayload from './ecosystem-stats.json'

export type EcosystemStatKind = 'count' | 'percent' | 'text'

export type LocalizedText = {
  fr: string
  en: string
}

/** Contrat JSON prêt pour un backend. */
export type EcosystemStat = {
  id: string
  kind: EcosystemStatKind
  value?: number
  prefix?: string
  suffix?: string
  display?: LocalizedText
  label: LocalizedText
}

export type EcosystemStatsPayload = {
  schemaVersion: number
  updatedAt: string
  source: string
  programmes: Record<string, EcosystemStat[]>
}

export const localEcosystemStats = localPayload as EcosystemStatsPayload

export function formatEcosystemStatValue(
  stat: EcosystemStat,
  language: 'fr' | 'en',
): string {
  if (stat.display) return stat.display[language]
  const core = stat.value == null ? '' : String(stat.value)
  return `${stat.prefix ?? ''}${core}${stat.suffix ?? ''}`
}

export function getProgrammeStats(
  programmeId: string,
  payload: EcosystemStatsPayload = localEcosystemStats,
): EcosystemStat[] {
  return payload.programmes[programmeId] ?? []
}

/**
 * Source actuelle : JSON local.
 * Plus tard : `VITE_ECOSYSTEM_STATS_URL` pointera vers l’API.
 */
export async function loadEcosystemStats(): Promise<EcosystemStatsPayload> {
  const endpoint = import.meta.env.VITE_ECOSYSTEM_STATS_URL?.trim()
  if (!endpoint) return localEcosystemStats

  const response = await fetch(endpoint, {
    headers: { Accept: 'application/json' },
    credentials: 'omit',
  })
  if (!response.ok) {
    throw new Error(`Ecosystem stats request failed (${response.status})`)
  }

  return (await response.json()) as EcosystemStatsPayload
}
