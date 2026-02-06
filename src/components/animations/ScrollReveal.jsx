import { motion } from 'framer-motion'
import { easeOutExpo, viewportSettings } from '../../utils/animations'

const variants = {
  fadeUp: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 }
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 }
  },
  scaleUp: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 }
  },
  slideLeft: {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 }
  },
  slideRight: {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 }
  },
  clipReveal: {
    initial: { clipPath: 'inset(100% 0 0 0)' },
    animate: { clipPath: 'inset(0% 0 0 0)' }
  }
}

export default function ScrollReveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 0.8,
  className = '',
  as = 'div'
}) {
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
