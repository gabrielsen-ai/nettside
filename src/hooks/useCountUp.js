import { useState, useEffect, useRef } from 'react'
import usePrefersReducedMotion from './usePrefersReducedMotion'

/**
 * Animates a number from 0 to `end` when `trigger` becomes true.
 * Respects prefers-reduced-motion by showing the final value immediately.
 *
 * @param {number} end - Target number
 * @param {boolean} trigger - Start animation when true
 * @param {Object} options
 * @param {number} options.duration - Duration in ms (default 2000)
 * @param {string} options.separator - Thousands separator (default ' ')
 * @returns {string} Formatted current value
 */
export default function useCountUp(end, trigger, options = {}) {
  const { duration = 2000, separator = ' ' } = options
  const prefersReduced = usePrefersReducedMotion()
  const [value, setValue] = useState(0)
  const rafRef = useRef(null)
  const startTimeRef = useRef(null)

  useEffect(() => {
    if (!trigger) return

    if (prefersReduced) {
      setValue(end)
      return
    }

    startTimeRef.current = null

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp
      const elapsed = timestamp - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * end))

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [trigger, end, duration, prefersReduced])

  // Format with separator
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator)
}
