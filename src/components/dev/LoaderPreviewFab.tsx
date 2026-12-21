import { useEffect, useState } from 'react'
import { BeeLoader } from '../BeeLoader'

type PreviewMode = 'splash' | 'navigation'

/** Outil de dev : affiche le loader en permanence pour itérer sur son design. */
export function LoaderPreviewFab() {
  const [mode, setMode] = useState<PreviewMode | null>(null)

  useEffect(() => {
    if (!mode) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMode(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mode])

  return (
    <>
      {mode === 'splash' && (
        <div className="boot-splash">
          <BeeLoader label="Loading…" />
        </div>
      )}

      {mode === 'navigation' && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-gradient-to-b from-white/55 via-white/35 to-white/55 backdrop-blur-[1px]">
          <div className="rounded-3xl border border-white/70 bg-white/85 px-6 py-5 shadow-soft">
            <BeeLoader size="sm" label="Chargement de la page" />
          </div>
        </div>
      )}

      <div className="fixed bottom-5 left-5 z-[210] flex flex-col items-start gap-2">
        {mode && (
          <div className="flex gap-1 rounded-full border border-neutral-200 bg-white p-1 text-xs font-semibold shadow-soft">
            {(['splash', 'navigation'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setMode(option)}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  mode === option ? 'bg-brand-500 text-white' : 'text-neutral-600 hover:bg-brand-50'
                }`}
              >
                {option === 'splash' ? 'Splash' : 'Navigation'}
              </button>
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => setMode(mode ? null : 'splash')}
          aria-pressed={Boolean(mode)}
          title={mode ? 'Masquer le loader (Échap)' : 'Afficher le loader'}
          className={`flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold shadow-[0_12px_32px_-10px_rgba(0,113,252,0.55)] transition-colors ${
            mode ? 'bg-ink text-white' : 'bg-accent-400 text-ink hover:bg-accent-300'
          }`}
        >
          <span aria-hidden="true">🐝</span>
          {mode ? 'Fermer' : 'Loader'}
        </button>
      </div>
    </>
  )
}
