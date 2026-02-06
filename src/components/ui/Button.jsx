import { motion } from 'framer-motion'
import { buttonHover, buttonTap } from '../../utils/animations'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  secondary: 'bg-transparent text-text border border-border hover:bg-primary hover:text-white hover:border-primary',
  accent: 'bg-accent text-white hover:bg-accent/90',
  text: 'bg-transparent text-primary hover:text-primary-dark underline underline-offset-4'
}

const sizes = {
  small: 'px-4 py-2 text-sm',
  default: 'px-6 py-3 text-base',
  large: 'px-8 py-4 text-lg'
}

export default function Button({
  children,
  variant = 'primary',
  size = 'default',
  href,
  type = 'button',
  className = '',
  onClick,
  disabled = false
}) {
  const baseClasses = `
    inline-flex items-center justify-center
    font-medium tracking-wide rounded-lg
    transition-colors duration-300
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseClasses}
        whileHover={!disabled ? buttonHover : undefined}
        whileTap={!disabled ? buttonTap : undefined}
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
      whileHover={!disabled ? buttonHover : undefined}
      whileTap={!disabled ? buttonTap : undefined}
    >
      {children}
    </motion.button>
  )
}
