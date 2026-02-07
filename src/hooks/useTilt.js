import { useState, useCallback, useRef } from 'react'
import usePrefersReducedMotion from './usePrefersReducedMotion'

/**
 * Provides a subtle 3D tilt effect on mouse move.
 * Disabled on touch devices and when reduced motion is preferred.
 *
 * @param {Object} options
 * @param {number} options.max - Maximum rotation in degrees (default 3)
 * @param {number} options.perspective - CSS perspective value (default 1000)
 * @returns {{ ref, style, onMouseMove, onMouseLeave }}
 */
export default function useTilt(options = {}) {
  const { max = 3, perspective = 1000 } = options
  const prefersReduced = usePrefersReducedMotion()
  const ref = useRef(null)
  const [style, setStyle] = useState({
    transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg)`,
    transition: 'transform 0.3s ease-out'
  })

  const isTouchDevice = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)

  const onMouseMove = useCallback((e) => {
    if (prefersReduced || isTouchDevice || !ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    setStyle({
      transform: `perspective(${perspective}px) rotateX(${-y * max}deg) rotateY(${x * max}deg)`,
      transition: 'transform 0.1s ease-out'
    })
  }, [prefersReduced, isTouchDevice, max, perspective])

  const onMouseLeave = useCallback(() => {
    setStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg)`,
      transition: 'transform 0.4s ease-out'
    })
  }, [perspective])

  return { ref, style, onMouseMove, onMouseLeave }
}
