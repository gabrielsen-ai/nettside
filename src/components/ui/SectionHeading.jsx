import ScrollReveal from '../animations/ScrollReveal'

export default function SectionHeading({
  children,
  subtitle,
  align = 'left',
  className = ''
}) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right'
  }

  return (
    <div className={`mb-12 md:mb-16 lg:mb-20 ${alignClasses[align]} ${className}`}>
      <ScrollReveal>
        <h2 className="text-section font-heading font-bold text-text tracking-tight">
          {children}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={0.1}>
          <p className="mt-4 md:mt-6 text-body-lg text-text-muted max-w-2xl">
            {subtitle}
          </p>
        </ScrollReveal>
      )}
    </div>
  )
}
