// Animation variants for consistent motion design
export const easeOutExpo = [0.22, 1, 0.36, 1]

// ============================================
// Scroll-based animation utilities
// ============================================

/**
 * Interpolate between values based on progress (0-1).
 * Maps an input progress value to an output range.
 *
 * @param {number} progress - Current progress value
 * @param {[number, number]} inputRange - Input range [start, end]
 * @param {[number, number]} outputRange - Output range [start, end]
 * @returns {number} Interpolated value
 */
export function interpolate(progress, inputRange, outputRange) {
  const [inputStart, inputEnd] = inputRange
  const [outputStart, outputEnd] = outputRange

  // Clamp progress to input range
  const clampedProgress = Math.max(inputStart, Math.min(inputEnd, progress))

  // Calculate ratio within input range
  const ratio = inputEnd === inputStart
    ? 0
    : (clampedProgress - inputStart) / (inputEnd - inputStart)

  // Map to output range
  return outputStart + ratio * (outputEnd - outputStart)
}

/**
 * Create CSS transform string for parallax effect.
 *
 * @param {number} progress - Scroll progress (0-1)
 * @param {number} intensity - Effect intensity multiplier (default 1)
 * @returns {string} CSS transform value
 */
export function createParallaxTransform(progress, intensity = 1) {
  const y = interpolate(progress, [0, 1], [50 * intensity, -50 * intensity])
  return `translateY(${y}px)`
}

/**
 * Easing functions for scroll-based animations.
 * Takes t (0-1) and returns eased value (0-1).
 */
export const scrollEasing = {
  // Smooth acceleration
  easeIn: (t) => t * t,
  // Smooth deceleration
  easeOut: (t) => t * (2 - t),
  // Smooth both ways
  easeInOut: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  // More dramatic easing
  easeOutCubic: (t) => 1 - Math.pow(1 - t, 3),
  easeInCubic: (t) => t * t * t
}

// ============================================
// Standard animation variants
// ============================================

export const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOutExpo }
  }
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.6, ease: easeOutExpo }
  }
}

export const scaleUp = {
  initial: { opacity: 0, scale: 0.95 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easeOutExpo }
  }
}

export const clipReveal = {
  initial: { clipPath: 'inset(100% 0 0 0)' },
  animate: {
    clipPath: 'inset(0% 0 0 0)',
    transition: { duration: 1.0, ease: easeOutExpo }
  }
}

export const slideIn = {
  initial: { x: -20, opacity: 0 },
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: easeOutExpo }
  }
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
}

export const staggerFast = {
  animate: {
    transition: {
      staggerChildren: 0.05
    }
  }
}

// For word-by-word text animation
export const wordAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOutExpo }
  }
}

// Viewport settings for scroll-triggered animations
export const viewportSettings = {
  once: true,
  margin: '-100px'
}

// Hover animations
export const hoverScale = {
  scale: 1.02,
  transition: { duration: 0.3, ease: easeOutExpo }
}

export const buttonHover = {
  scale: 1.05,
  transition: { duration: 0.3, ease: easeOutExpo }
}

export const buttonTap = {
  scale: 0.98
}
