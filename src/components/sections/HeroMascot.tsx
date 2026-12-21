import { useEffect, useRef, useState } from 'react'
import { OptimizedImage } from '../OptimizedImage'
import { BRAND_MASCOT_PATH, BRAND_MASCOT_WELCOME_WEBM_PATH } from '../../constants/brand'
import { shouldSimplifyMotion } from '../../lib/animation'
import { onBootSplashDone } from '../../utils/bootSplash'

/** Laisse l'entrée GSAP de la mascotte se terminer avant de lancer l'animation. */
const START_DELAY_MS = 1400

const MASCOT_CLASS =
  'h-auto w-[min(68vw,210px)] object-contain object-bottom drop-shadow-[0_28px_56px_rgba(0,113,252,0.48)] sm:w-[300px] md:w-[380px] lg:w-[440px] xl:w-[500px]'

/**
 * Safari / iOS ne gèrent pas l'alpha des WebM (fond noir) : on garde l'image fixe.
 * Desktop/tablette uniquement : la vidéo pèse ~750 Ko.
 */
function canPlayWelcomeVideo() {
  const ua = navigator.userAgent
  const webKitOnly =
    /iP(hone|ad|od)/.test(ua) || (/Safari\//.test(ua) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(ua))
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  return (
    !webKitOnly &&
    !saveData &&
    !shouldSimplifyMotion() &&
    window.matchMedia('(min-width: 768px)').matches &&
    document.createElement('video').canPlayType('video/webm; codecs="vp9"') !== ''
  )
}

export function HeroMascot({ alt }: { alt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [enabled] = useState(() => typeof window !== 'undefined' && canPlayWelcomeVideo())
  const [state, setState] = useState<'idle' | 'playing' | 'done'>('idle')

  useEffect(() => {
    const video = videoRef.current
    if (!enabled || !video) return

    let startTimer: number | undefined
    let ready = false
    let due = false
    const tryPlay = () => {
      if (!ready || !due) return
      video
        .play()
        .then(() => setState('playing'))
        .catch(() => setState('done'))
    }
    const onReady = () => {
      ready = true
      tryPlay()
    }
    const onEnded = () => setState('done')

    const unsubscribe = onBootSplashDone(() => {
      video.muted = true
      video.src = BRAND_MASCOT_WELCOME_WEBM_PATH
      video.load()
      startTimer = window.setTimeout(() => {
        due = true
        tryPlay()
      }, START_DELAY_MS)
    })
    video.addEventListener('canplaythrough', onReady, { once: true })
    video.addEventListener('ended', onEnded)

    return () => {
      unsubscribe()
      window.clearTimeout(startTimer)
      video.removeEventListener('canplaythrough', onReady)
      video.removeEventListener('ended', onEnded)
      video.pause()
    }
  }, [enabled])

  const playing = state === 'playing'

  return (
    <div className="relative">
      <OptimizedImage
        src={BRAND_MASCOT_PATH}
        alt={alt}
        width={520}
        height={560}
        priority="high"
        skipDerivedFormats
        className={`relative ${MASCOT_CLASS} ${playing ? '!opacity-0' : ''}`}
      />
      {enabled && state !== 'done' && (
        // Cadrage calé sur l'image de départ : abeille de 765px dans un carré de 1024px (marges 130/102)
        <video
          ref={videoRef}
          className={`pointer-events-none absolute left-[-17%] top-0 -mt-[12.84%] aspect-square w-[133.86%] max-w-none drop-shadow-[0_28px_56px_rgba(0,113,252,0.48)] ${
            playing ? 'opacity-100' : 'opacity-0'
          }`}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
        />
      )}
    </div>
  )
}
