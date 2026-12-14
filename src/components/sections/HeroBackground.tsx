import { forwardRef, useEffect, useRef, type ReactNode } from 'react'
import { HexField } from './HexField'
import { useParallax } from '../../hooks/useParallax'
import { ensureGsapPlugins, gsap, shouldSimplifyMotion } from '../../lib/animation'

interface HeroBackgroundProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'compact'
  tone?: 'light' | 'dark'
  fillViewport?: boolean
}

export const HeroBackground = forwardRef<HTMLElement, HeroBackgroundProps>(
  function HeroBackground(
    {
      children,
      className = '',
      variant = 'default',
      tone = 'light',
      fillViewport = false,
    },
    ref,
  ) {
    const isDark = tone === 'dark'
    const isViewportHero = fillViewport && isDark && variant === 'default'
    const parallaxY = useParallax(isViewportHero ? 0.08 : 0)
    const hexWrapRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
      if (!isViewportHero) return
      if (shouldSimplifyMotion()) return

      ensureGsapPlugins()
      const hex = hexWrapRef.current

      const ctx = gsap.context(() => {
        if (hex) {
          gsap.to(hex, {
            opacity: 0.2,
            y: -32,
            ease: 'none',
            scrollTrigger: {
              trigger: '#hero',
              start: 'center top',
              end: 'bottom top',
              scrub: 0.6,
            },
          })
        }

        const mascot = document.querySelector('.hero-anim-mascot')
        if (mascot) {
          gsap.to(mascot, {
            opacity: 0,
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: '#hero',
              start: '60% top',
              end: 'bottom top',
              scrub: 0.4,
            },
          })
        }
      })

      return () => ctx.revert()
    }, [isViewportHero])

    const sizeClasses = isViewportHero
      ? 'flex bg-night-bg max-md:min-h-0 max-md:items-start md:min-h-[calc(100svh-4rem)] md:items-center overflow-hidden py-8 pb-10 md:py-10 md:pb-12 lg:py-12'
      : variant === 'compact'
        ? 'pt-4 pb-6 md:pt-6 md:pb-8 lg:pt-8 lg:pb-10 min-h-[380px] lg:min-h-[420px] mb-16 md:mb-20'
        : isDark
          ? 'pt-10 pb-12 md:pt-14 md:pb-16 lg:pt-16 lg:pb-20 min-h-[560px] lg:min-h-[640px]'
          : 'pt-4 pb-8 md:pt-6 md:pb-12 lg:pt-8 lg:pb-16 min-h-[600px] lg:min-h-[700px] xl:min-h-[800px]'

    return (
      <section
        ref={ref}
        id="hero"
        className={`relative ${sizeClasses} ${className}`}
        style={{ isolation: 'isolate' }}
      >
        <div
          className="absolute inset-y-0 left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden"
          style={{ zIndex: 0 }}
          aria-hidden="true"
        >
          {isDark ? (
            <div className="hero-bg-scroll-layer absolute inset-0">
              <div className="absolute inset-0 bg-night-bg" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_16%_18%,rgba(0,113,252,0.28),transparent_46%),radial-gradient(ellipse_at_82%_28%,rgba(253,192,2,0.14),transparent_40%),radial-gradient(ellipse_at_72%_72%,rgba(31,195,251,0.16),transparent_42%),radial-gradient(ellipse_at_40%_100%,rgba(2,45,143,0.45),transparent_50%)]" />
              <div
                ref={hexWrapRef}
                className="absolute inset-0 will-change-transform"
                style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
              >
                <HexField
                  density="full"
                  idPrefix="hero-hex"
                  className="hero-hex-field"
                  interactive={isViewportHero}
                />
              </div>
              <div className="hero-readability-scrim pointer-events-none absolute inset-0" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#0D1B30] sm:h-24" />
            </div>
          ) : (
            <>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,113,252,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,113,252,0.12)_1px,transparent_1px)] bg-[size:40px_40px]" />
              <div
                className="absolute top-20 right-16 h-28 w-28 rounded-2xl border-2 border-brand-300/70 animate-float-shape md:right-20 md:h-32 md:w-32"
                style={{ animationDelay: '0s' }}
              />
              <div
                className="absolute bottom-24 left-12 h-20 w-20 rounded-full border-2 border-brand-300/65 animate-float-gentle md:bottom-32 md:left-16 md:h-24 md:w-24"
                style={{ animationDelay: '1s' }}
              />
            </>
          )}
        </div>

        <div
          className={`relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${
            isViewportHero ? 'flex flex-1 items-center' : ''
          }`}
        >
          {children}
        </div>
      </section>
    )
  },
)
