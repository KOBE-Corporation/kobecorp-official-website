import { useEffect, useRef } from 'react'
import {
  BRAND_MASCOT_LOADER_MP4_PATH,
  BRAND_MASCOT_LOADER_POSTER_PATH,
  BRAND_MASCOT_LOADER_WEBM_PATH,
} from '../constants/brand'

interface BeeLoaderProps {
  label: string
  size?: 'sm' | 'md'
}

/**
 * Loader mascotte. Les styles `.bee-loader*` sont inlinés dans index.html :
 * le splash initial utilise le même markup avant le chargement du bundle.
 */
export function BeeLoader({ label, size = 'md' }: BeeLoaderProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    // React ne reflète pas `muted` en attribut : requis pour l'autoplay mobile
    video.muted = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
      return
    }
    video.play().catch(() => {})
  }, [])

  return (
    <div className={`bee-loader${size === 'sm' ? ' bee-loader--sm' : ''}`} role="status" aria-live="polite">
      <div className="bee-loader__stage" aria-hidden="true">
        <svg className="bee-loader__ring" viewBox="0 0 120 120">
          <path className="bee-loader__ring-track" d="M60 6 106.8 33v54L60 114 13.2 87V33Z" />
          <path className="bee-loader__ring-runner" d="M60 6 106.8 33v54L60 114 13.2 87V33Z" />
          <path
            className="bee-loader__ring-runner bee-loader__ring-runner--accent"
            d="M60 6 106.8 33v54L60 114 13.2 87V33Z"
          />
        </svg>
        <span className="bee-loader__shadow" />
        <span className="bee-loader__pollen" />
        <span className="bee-loader__pollen bee-loader__pollen--2" />
        <span className="bee-loader__pollen bee-loader__pollen--3" />
        <div className="bee-loader__bee">
          <video
            ref={videoRef}
            className="bee-loader__video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            width={320}
            height={320}
            poster={BRAND_MASCOT_LOADER_POSTER_PATH}
          >
            <source src={BRAND_MASCOT_LOADER_WEBM_PATH} type="video/webm" />
            <source src={BRAND_MASCOT_LOADER_MP4_PATH} type="video/mp4" />
          </video>
        </div>
      </div>
      <div className="bee-loader__cells" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <span className="bee-loader__label">{label}</span>
    </div>
  )
}
