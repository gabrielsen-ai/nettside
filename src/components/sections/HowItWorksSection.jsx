import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'
import useScrollProgress from '../../hooks/useScrollProgress'
import { interpolate } from '../../utils/animations'

const steps = [
  {
    number: '01',
    title: 'Velg pakke',
    description: 'Velg mellom Førstegang (500 kr) eller Profesjonell (3 000 kr) – avhengig av hva du trenger.'
  },
  {
    number: '02',
    title: 'Fortell oss om bedriften',
    description: 'Vi samler informasjon om din bedrift – logo, farger, tekst og bilder. Du trenger bare å svare på noen spørsmål.'
  },
  {
    number: '03',
    title: 'Nettsiden er klar',
    description: 'Vi designer og bygger nettsiden din. Du får en ferdig, profesjonell nettside klar til bruk.'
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
          subtitle="Fra bestilling til ferdig nettside på bare noen dager."
        >
          Så enkelt er det
        </SectionHeading>

        <div className="max-w-4xl mx-auto mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Timeline */}
            <div className="relative">
              {/* Vertical timeline line - background */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

              {/* Vertical timeline line - progress fill */}
              <div
                className="absolute left-6 top-0 w-0.5 bg-gradient-to-b from-primary to-accent transition-none"
                style={{ height: `${timelineProgress}%` }}
              />

              <div className="space-y-12">
                {steps.map((step, index) => {
                  const stepStart = 0.15 + index * 0.2
                  const stepOpacity = interpolate(progress, [stepStart, stepStart + 0.12], [0.3, 1])
                  const stepActive = progress > stepStart + 0.06

                  return (
                    <ScrollReveal key={step.number} variant="fadeUp" delay={index * 0.15}>
                      <div
                        className="flex gap-8 items-start"
                        style={{ opacity: stepOpacity }}
                      >
                        {/* Step number circle */}
                        <div
                          className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-heading font-bold text-sm transition-all duration-500 ${
                            stepActive
                              ? 'bg-gradient-to-br from-primary to-accent text-white shadow-lg'
                              : 'bg-bg text-text-muted border-2 border-border'
                          }`}
                        >
                          {step.number}
                        </div>

                        {/* Content */}
                        <div className="pt-2">
                          <h3 className="text-xl font-heading font-semibold text-text mb-2">
                            {step.title}
                          </h3>
                          <p className="text-text-muted leading-relaxed">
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
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/images/team/gruppe.jpg"
                  alt="Nikolai og Mathias jobber sammen"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/30 to-transparent" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
