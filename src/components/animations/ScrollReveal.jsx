import { motion } from 'framer-motion'
import { easeOutExpo, viewportSettings } from '../../utils/animations'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'

const variants = {
  fadeUp: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 }
  },
  blurUp: {
    initial: { opacity: 0, y: 20, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' }
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 }
  },
  scaleUp: {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 }
  },
  slideLeft: {
    initial: { opacity: 0, x: 32 },
    animate: { opacity: 1, x: 0 }
  },
  slideRight: {
    initial: { opacity: 0, x: -32 },
    animate: { opacity: 1, x: 0 }
  },
  clipReveal: {
    initial: { clipPath: 'inset(100% 0 0 0)' },
    animate: { clipPath: 'inset(0% 0 0 0)' }
  },
  blurIn: {
    initial: { opacity: 0, filter: 'blur(12px)' },
    animate: { opacity: 1, filter: 'blur(0px)' }
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.9, filter: 'blur(6px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)' }
  }
}

export default function ScrollReveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 0.7,
  className = '',
  as = 'div'
}) {
  const prefersReduced = usePrefersReducedMotion()

  if (prefersReduced) {
    const Tag = as || 'div'
    return <Tag className={className}>{children}</Tag>
  }

  const Component = motion[as] || motion.div
  const selectedVariant = variants[variant] || variants.fadeUp

  return (
    <Component
      initial={selectedVariant.initial}
      whileInView={selectedVariant.animate}
      viewport={viewportSettings}
      transition={{
        duration,
        delay,
        ease: easeOutExpo
      }}
      className={className}
    >
      {children}
    </Component>
  )
}
