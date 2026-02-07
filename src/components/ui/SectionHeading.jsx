import ScrollReveal from '../animations/ScrollReveal'

export default function SectionHeading({
  children,
  subtitle,
  align = 'left',
  className = ''
}) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  const subtitleAlign = {
    left: '',
    center: 'mx-auto',
    right: 'ml-auto'
  }

  return (
    <div className={`mb-12 md:mb-16 lg:mb-20 ${alignClasses[align]} ${className}`}>
      <ScrollReveal variant="blurUp">
        <h2 className="text-section font-heading font-bold text-text tracking-tight">
          {children}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={0.1} variant="blurUp">
          <p className={`mt-4 md:mt-6 text-body-lg text-text-muted max-w-2xl ${subtitleAlign[align]}`}>
            {subtitle}
          </p>
        </ScrollReveal>
      )}
    </div>
  )
}
