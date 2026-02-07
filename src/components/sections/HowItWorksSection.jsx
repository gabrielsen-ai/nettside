import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'
import useScrollProgress from '../../hooks/useScrollProgress'
import { interpolate } from '../../utils/animations'

const steps = [
  {
    number: '01',
    title: 'Gratis vurdering (10 min)',
    description: 'Du får konkrete forslag til hva som gir flest henvendelser.'
  },
  {
    number: '02',
    title: 'Vi lager første utkast',
    description: 'Du godkjenner retning, og vi justerer til du er fornøyd.'
  },
  {
    number: '03',
    title: 'Publisering og synlighet',
    description: 'Nettsiden publiseres og vi hjelper deg å bli funnet når folk søker lokalt.'
  }
]

export default function HowItWorksSection() {
  const { ref, progress } = useScrollProgress({ smooth: 0.06 })

  const timelineProgress = interpolate(progress, [0.1, 0.8], [0, 100])

  return (
    <section
      ref={ref}
      id="hvordan"
      className="py-24 md:py-32 lg:py-40 bg-surface relative overflow-hidden"
    >
      <Container>
        <SectionHeading
          align="center"
          subtitle="Tre enkle steg til en nettside som gir flere henvendelser."
        >
          Hvordan det fungerer
        </SectionHeading>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Timeline */}
            <div className="relative">
              {/* Vertical timeline line - background */}
              <div className="absolute left-[23px] top-0 bottom-0 w-px bg-border-light" />

              {/* Vertical timeline line - progress fill */}
              <div
                className="absolute left-[23px] top-0 w-px bg-gradient-to-b from-primary to-accent transition-none"
                style={{ height: `${timelineProgress}%` }}
              />

              <div className="space-y-10">
                {steps.map((step, index) => {
                  const stepStart = 0.15 + index * 0.2
                  const stepOpacity = interpolate(progress, [stepStart, stepStart + 0.12], [0.35, 1])
                  const stepActive = progress > stepStart + 0.06

                  return (
                    <ScrollReveal key={step.number} variant="fadeUp" delay={index * 0.12}>
                      <div
                        className="flex gap-6 items-start"
                        style={{ opacity: stepOpacity }}
                      >
                        {/* Step number circle */}
                        <div
                          className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-heading font-bold text-sm transition-all duration-700 ${
                            stepActive
                              ? 'bg-primary text-white shadow-[0_0_0_4px_rgba(37,99,235,0.1)]'
                              : 'bg-white text-text-muted border border-border-light'
                          }`}
                        >
                          {step.number}
                        </div>

                        {/* Content */}
                        <div className="pt-2.5">
                          <h3 className="text-lg md:text-xl font-heading font-semibold text-text mb-1.5">
                            {step.title}
                          </h3>
                          <p className="text-text-muted text-sm md:text-base leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  )
                })}
              </div>
            </div>

            {/* Image */}
            <ScrollReveal variant="slideLeft" delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden shadow-lg ring-1 ring-black/[0.04]">
                <img
                  src="/images/team/gruppe.jpg"
                  alt="Nikolai og Mathias jobber sammen"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
