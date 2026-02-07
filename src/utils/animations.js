// Animation variants for consistent motion design
export const easeOutExpo = [0.22, 1, 0.36, 1]

// ============================================
// Scroll-based animation utilities
// ============================================

/**
 * Interpolate between values based on progress (0-1).
 * Maps an input progress value to an output range.
 */
export function interpolate(progress, inputRange, outputRange) {
  const [inputStart, inputEnd] = inputRange
  const [outputStart, outputEnd] = outputRange

  const clampedProgress = Math.max(inputStart, Math.min(inputEnd, progress))

  const ratio = inputEnd === inputStart
    ? 0
    : (clampedProgress - inputStart) / (inputEnd - inputStart)

  return outputStart + ratio * (outputEnd - outputStart)
}

/**
 * Create CSS transform string for parallax effect.
 */
export function createParallaxTransform(progress, intensity = 1) {
  const y = interpolate(progress, [0, 1], [50 * intensity, -50 * intensity])
  return `translateY(${y}px)`
}

/**
 * Easing functions for scroll-based animations.
 */
export const scrollEasing = {
  easeIn: (t) => t * t,
  easeOut: (t) => t * (2 - t),
  easeInOut: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  easeOutCubic: (t) => 1 - Math.pow(1 - t, 3),
  easeInCubic: (t) => t * t * t
}

// ============================================
// Standard animation variants
// ============================================

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo }
  }
}

export const blurUp = {
  initial: { opacity: 0, y: 20, filter: 'blur(8px)' },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: easeOutExpo }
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
  initial: { opacity: 0, scale: 0.96 },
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
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export const staggerFast = {
  hidden: {},
  visible: {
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
  margin: '-80px'
}

// Hover animations (subtle y-lift, not scale)
export const hoverLift = {
  y: -4,
  transition: { duration: 0.3, ease: easeOutExpo }
}

export const buttonHover = {
  y: -2,
  transition: { duration: 0.25, ease: easeOutExpo }
}

export const buttonTap = {
  y: 0,
  scale: 0.98
}
