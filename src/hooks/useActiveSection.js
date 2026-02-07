import { useState, useEffect } from 'react'

/**
 * Tracks which section is currently in view using IntersectionObserver.
 *
 * @param {string[]} sectionIds - Array of section element IDs
 * @param {Object} options
 * @param {number} options.threshold - Intersection threshold (default 0.3)
 * @param {string} options.rootMargin - Root margin (default '-20% 0px -60% 0px')
 * @returns {string} The currently active section ID (with #)
 */
export default function useActiveSection(sectionIds, options = {}) {
  const { rootMargin = '-20% 0px -60% 0px' } = options
  const [activeSection, setActiveSection] = useState(sectionIds[0] || '')

  useEffect(() => {
    const observers = []

    sectionIds.forEach((id) => {
      const cleanId = id.replace('#', '')
      const element = document.getElementById(cleanId)
      if (!element) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${cleanId}`)
            }
          })
        },
        { rootMargin, threshold: 0 }
      )

      observer.observe(element)
      observers.push(observer)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
    }
  }, [sectionIds, rootMargin])

  return activeSection
}
