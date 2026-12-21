import { useState } from 'react'
import type { ImgHTMLAttributes, CSSProperties } from 'react'
import { deriveLocalFormatSources, withUnsplashAutoFormat } from '../utils/imageUrl'

interface OptimizedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  width?: number
  height?: number
  /** Variante WebP explicite (imports Vite hashés). Sinon dérivée pour les chemins /public. */
  webpSrc?: string
  /** Variante AVIF explicite (imports Vite hashés). */
  avifSrc?: string
  /** Désactive la dérivation auto .webp/.avif (quand ces fichiers n’existent pas). */
  skipDerivedFormats?: boolean
  /** high = au-dessus de la ligne de flottaison (eager + fetchpriority), sinon lazy. */
  priority?: 'high' | 'low' | 'auto'
  className?: string
}

/**
 * Image optimisée SEO / perf :
 * - <picture> avec AVIF → WebP → raster original (générés par scripts/optimize-images.mjs)
 * - Lazy par défaut, eager + fetchpriority=high pour priority="high"
 * - width/height (+ aspect-ratio) pour limiter le CLS
 */
export function OptimizedImage({
  src,
  alt,
  width,
  height,
  webpSrc,
  avifSrc,
  skipDerivedFormats = false,
  priority = 'auto',
  className = '',
  style,
  ...props
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState(false)

  const resolvedSrc = withUnsplashAutoFormat(src)
  const derived = skipDerivedFormats ? {} : deriveLocalFormatSources(resolvedSrc)
  const avif = avifSrc ?? derived.avif
  const webp = webpSrc ?? derived.webp
  const usePicture = Boolean(avif || webp)

  const isHigh = priority === 'high'
  const fetchPriority = isHigh ? 'high' : priority === 'low' ? 'low' : undefined

  const sizingStyle: CSSProperties | undefined =
    width && height
      ? { aspectRatio: `${width} / ${height}`, ...style }
      : style

  const imgClassName = `${className} ${!isLoaded && !error ? 'opacity-0 bg-transparent' : 'opacity-100'} transition-opacity duration-300`

  const image = (
    <img
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      loading={isHigh ? 'eager' : 'lazy'}
      decoding={isHigh ? 'sync' : 'async'}
      fetchPriority={fetchPriority}
      className={imgClassName}
      style={sizingStyle}
      onLoad={() => setIsLoaded(true)}
      onError={() => setError(true)}
      {...props}
    />
  )

  if (!usePicture) {
    return image
  }

  return (
    <picture className="contents">
      {avif ? <source type="image/avif" srcSet={avif} /> : null}
      {webp ? <source type="image/webp" srcSet={webp} /> : null}
      {image}
    </picture>
  )
}
