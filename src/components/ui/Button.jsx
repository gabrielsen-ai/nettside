import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md',
  secondary: 'bg-transparent text-text border border-border hover:border-primary hover:text-primary',
  ghost: 'bg-transparent text-text-muted hover:text-primary hover:bg-primary/5',
  accent: 'bg-accent text-white hover:bg-accent/90 shadow-sm',
}

const sizes = {
  small: 'px-4 py-2 text-sm gap-2',
  default: 'px-6 py-3 text-sm gap-2',
  large: 'px-8 py-4 text-base gap-2.5',
}

const hoverAnimation = {
  y: -2,
  transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
}

const tapAnimation = {
  y: 0,
  scale: 0.98,
}

export default function Button({
  children,
  variant = 'primary',
  size = 'default',
  href,
  type = 'button',
  className = '',
  onClick,
  disabled = false,
  glow = false,
}) {
  const baseClasses = [
    'inline-flex items-center justify-center',
    'font-semibold rounded-xl',
    'transition-all duration-300',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    variants[variant] || variants.primary,
    sizes[size] || sizes.default,
    glow ? 'glow' : '',
    className,
  ].filter(Boolean).join(' ')

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseClasses}
        whileHover={!disabled ? hoverAnimation : undefined}
        whileTap={!disabled ? tapAnimation : undefined}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      whileHover={!disabled ? hoverAnimation : undefined}
      whileTap={!disabled ? tapAnimation : undefined}
    >
      {children}
    </motion.button>
  )
}
