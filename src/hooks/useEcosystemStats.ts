import { useEffect, useState } from 'react'
import {
  loadEcosystemStats,
  localEcosystemStats,
  type EcosystemStatsPayload,
} from '../data/ecosystemStats'

/** Stats écosystème : JSON local maintenant, API dès que l’URL est configurée. */
export function useEcosystemStats(): EcosystemStatsPayload {
  const [payload, setPayload] = useState<EcosystemStatsPayload>(localEcosystemStats)

  useEffect(() => {
    let cancelled = false

    loadEcosystemStats()
      .then((next) => {
        if (!cancelled) setPayload(next)
      })
      .catch(() => {
        if (!cancelled) setPayload(localEcosystemStats)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return payload
}
