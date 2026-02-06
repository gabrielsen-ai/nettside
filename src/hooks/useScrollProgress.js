import { useRef, useState, useEffect, useCallback } from 'react'

/**
 * Hook for tracking scroll progress of an element relative to viewport.
 * Returns a normalized progress value (0-1) with smooth interpolation.
 *
 * @param {Object} options
 * @param {number} options.smooth - Lerp factor for smooth interpolation (0-1, default 0.1)
 * @param {string} options.start - When to start tracking: 'top' or 'center' (default 'top')
 * @returns {{ ref: React.RefObject, progress: number, isInView: boolean }}
 */
export default function useScrollProgress(options = {}) {
  const { smooth = 0.1, start = 'top' } = options

  const ref = useRef(null)
  const [progress, setProgress] = useState(0)
  const [isInView, setIsInView] = useState(false)
  const rafRef = useRef(null)
  const currentProgressRef = useRef(0)

  const updateProgress = useCallback(() => {
    const element = ref.current
    if (!element) return

    const rect = element.getBoundingClientRect()
    const windowHeight = window.innerHeight

    // Calculate raw progress based on element position
    // 0 = element just entered viewport from bottom
    // 1 = element just exited viewport from top
    let rawProgress
    if (start === 'center') {
      // Progress based on element center crossing viewport center
      const elementCenter = rect.top + rect.height / 2
      rawProgress = 1 - (elementCenter / windowHeight)
    } else {
      // Progress based on element top crossing viewport
      rawProgress = 1 - (rect.bottom / (windowHeight + rect.height))
    }

    const clampedProgress = Math.max(0, Math.min(1, rawProgress))

    // Smooth interpolation (lerp)
    currentProgressRef.current += (clampedProgress - currentProgressRef.current) * smooth

    // Update state only if change is significant (reduce re-renders)
    const roundedProgress = Math.round(currentProgressRef.current * 1000) / 1000
    setProgress(prev => {
      if (Math.abs(prev - roundedProgress) > 0.001) {
        return roundedProgress
      }
      return prev
    })

    // Check if element is in view
    const inView = rect.top < windowHeight && rect.bottom > 0
    setIsInView(inView)

    rafRef.current = requestAnimationFrame(updateProgress)
  }, [smooth, start])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(updateProgress)

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [updateProgress])

  return { ref, progress, isInView }
}

/**
 * Hook for tracking global scroll progress (entire page).
 *
 * @param {Object} options
 * @param {number} options.smooth - Lerp factor (default 0.1)
 * @returns {{ progress: number, scrollY: number }}
 */
export function useGlobalScrollProgress(options = {}) {
  const { smooth = 0.1 } = options

  const [progress, setProgress] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const rafRef = useRef(null)
  const currentProgressRef = useRef(0)

  useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const rawProgress = docHeight > 0 ? window.scrollY / docHeight : 0
      const clampedProgress = Math.max(0, Math.min(1, rawProgress))

      // Smooth interpolation
      currentProgressRef.current += (clampedProgress - currentProgressRef.current) * smooth

      const roundedProgress = Math.round(currentProgressRef.current * 1000) / 1000
      setProgress(roundedProgress)
      setScrollY(window.scrollY)

      rafRef.current = requestAnimationFrame(updateProgress)
    }

    rafRef.current = requestAnimationFrame(updateProgress)

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [smooth])

  return { progress, scrollY }
}
