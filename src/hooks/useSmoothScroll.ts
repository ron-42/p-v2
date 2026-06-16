import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'

let lenisInstance: Lenis | null = null

/** Access the active Lenis instance (null when reduced motion is on). */
export function getLenis(): Lenis | null {
  return lenisInstance
}

/**
 * Sets up Lenis momentum/inertia smooth scrolling and resets scroll position
 * on route change. Disabled when the user prefers reduced motion.
 */
export function useSmoothScroll() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      // easeOutExpo for smooth, natural deceleration
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })
    lenisInstance = lenis

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenisInstance = null
    }
  }, [reduceMotion])

  // Reset to top instantly on navigation.
  useEffect(() => {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [pathname])
}
