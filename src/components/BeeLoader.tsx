import { BRAND_MASCOT_LOADER_PATH } from '../constants/brand'
import { deriveLocalFormatSources } from '../utils/imageUrl'

interface BeeLoaderProps {
  label: string
  size?: 'sm' | 'md'
}

const beeSources = deriveLocalFormatSources(BRAND_MASCOT_LOADER_PATH)

/**
 * Loader mascotte. Les styles `.bee-loader*` sont inlinés dans index.html :
 * le splash initial utilise le même markup avant le chargement du bundle.
 */
export function BeeLoader({ label, size = 'md' }: BeeLoaderProps) {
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
          <span className="bee-loader__wing bee-loader__wing--left" />
          <span className="bee-loader__wing bee-loader__wing--right" />
          <picture>
            {beeSources.avif ? <source type="image/avif" srcSet={beeSources.avif} /> : null}
            {beeSources.webp ? <source type="image/webp" srcSet={beeSources.webp} /> : null}
            <img
              className="bee-loader__img"
              src={BRAND_MASCOT_LOADER_PATH}
              alt=""
              width={240}
              height={257}
              decoding="async"
            />
          </picture>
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
