import { useEffect, useRef } from 'react'
import Lenis from '@studio-freight/lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'

export default function SmoothScroll({ children }) {
  const prefersReduced = usePrefersReducedMotion()
  const lenisRef = useRef(null)

  useEffect(() => {
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })

    lenisRef.current = lenis

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    function raf(time) {
      lenis.raf(time * 1000)
    }

    // Use GSAP ticker for RAF instead of manual rAF
    const gsap = ScrollTrigger.core || window.gsap
    if (typeof gsap !== 'undefined' && gsap.ticker) {
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
    } else {
      // Fallback to manual rAF
      let animationId
      function animate(time) {
        lenis.raf(time)
        animationId = requestAnimationFrame(animate)
      }
      animationId = requestAnimationFrame(animate)

      return () => {
        cancelAnimationFrame(animationId)
        lenis.destroy()
        lenisRef.current = null
      }
    }

    return () => {
      if (typeof gsap !== 'undefined' && gsap.ticker) {
        gsap.ticker.remove(raf)
      }
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReduced])

  return <>{children}</>
}
