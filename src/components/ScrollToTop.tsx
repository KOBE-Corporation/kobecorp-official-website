import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToSection } from '../utils/scrollToSection'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const previousPathname = useRef(pathname)
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current)
    }

    const isPathChange = previousPathname.current !== pathname
    previousPathname.current = pathname

    if (isPathChange && !hash) {
      scrollTimeoutRef.current = setTimeout(() => {
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
        })
      }, 50)
      return
    }

    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let attempts = 0
      const maxAttempts = 10

      // Les pages sont chargées à la demande : la section peut arriver un peu plus tard
      const tryScroll = () => {
        attempts++
        if (scrollToSection(id, { smooth: false, updateHash: false }) || attempts >= maxAttempts) {
          return
        }

        scrollTimeoutRef.current = setTimeout(() => {
          tryScroll()
        }, 50 * attempts)
      }

      scrollTimeoutRef.current = setTimeout(() => {
        tryScroll()
      }, 100)

      return () => {
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current)
        }
      }
    }

    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [pathname, hash])

  return null
}

export default ScrollToTop
