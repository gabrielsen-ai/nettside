import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, Building2, HelpCircle, User } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'
import Stepper, { Step } from '../ui/Stepper'

const inputClasses = `
  w-full px-4 py-3.5 rounded-xl border border-border-light bg-bg-subtle
  text-text text-sm placeholder:text-text-muted/40
  focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10
  outline-none transition-all duration-300
`.trim()

function FormField({ label, children }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text">
        {label}
      </label>
      {children}
    </div>
  )
}

const sidebarSteps = [
  { num: '01', text: 'Vi leser gjennom behovet ditt samme dag.' },
  { num: '02', text: 'Du får et konkret forslag og pris.' },
  { num: '03', text: 'Vi lager første utkast på kort tid.' },
]

export default function ContactSection() {
  const [formData, setFormData] = useState({
    bedriftsnavn: '',
    hvorfor: '',
    navn: '',
    telefon: '',
    epost: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    console.log('Kontaktforespørsel:', formData)
    setIsSubmitted(true)
  }

  return (
    <section id="kontakt" className="py-24 md:py-32 lg:py-40 relative overflow-hidden">
      <Container>
        <SectionHeading
          align="center"
          subtitle="Svar på noen få spørsmål – få svar innen 24 timer."
        >
          Få gratis vurdering
        </SectionHeading>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <ScrollReveal variant="fadeUp" className="lg:col-span-2">
            <div className="card-elevated rounded-2xl overflow-hidden">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 px-8 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    >
                      <CheckCircle size={56} className="text-accent-green mb-4" />
                    </motion.div>
                    <h3 className="text-xl font-heading font-bold text-text mb-2">
                      Takk for henvendelsen!
                    </h3>
                    <p className="text-sm text-text-muted max-w-sm">
                      Vi har mottatt forespørselen din og svarer deg innen 24 timer med et konkret forslag.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="form" exit={{ opacity: 0 }}>
                    <Stepper
                      initialStep={1}
                      onFinalStepCompleted={handleSubmit}
                      backButtonText="Tilbake"
                      nextButtonText="Neste"
                      disableStepIndicators={false}
                      stepLabels={['Bedrift', 'Hvorfor', 'Kontakt']}
                    >
                      {/* Step 1: Bedriftsnavn */}
                      <Step>
                        <div className="space-y-1.5 mb-5">
                          <div className="flex items-center gap-2 text-primary">
                            <Building2 size={18} />
                            <h3 className="font-heading font-semibold text-base text-text">
                              Hva heter bedriften?
                            </h3>
                          </div>
                          <p className="text-sm text-text-muted/70">
                            Vi tilpasser forslaget til din bransje.
                          </p>
                        </div>
                        <div className="space-y-4">
                          <FormField label="Bedriftsnavn">
                            <input
                              type="text"
                              value={formData.bedriftsnavn}
                              onChange={(e) => handleChange('bedriftsnavn', e.target.value)}
                              className={inputClasses}
                              placeholder="F.eks. Hansen Rørlegger AS"
                            />
                          </FormField>
                        </div>
                      </Step>

                      {/* Step 2: Hvorfor */}
                      <Step>
                        <div className="space-y-1.5 mb-5">
                          <div className="flex items-center gap-2 text-primary">
                            <HelpCircle size={18} />
                            <h3 className="font-heading font-semibold text-base text-text">
                              Hvorfor trenger du ny nettside?
                            </h3>
                          </div>
                          <p className="text-sm text-text-muted/70">
                            Hjelper oss å forstå hva som er viktigst for deg.
                          </p>
                        </div>
                        <div className="space-y-4">
                          <FormField label="Fortell kort">
                            <textarea
                              value={formData.hvorfor}
                              onChange={(e) => handleChange('hvorfor', e.target.value)}
                              className={`${inputClasses} resize-none`}
                              rows={4}
                              placeholder="F.eks. vil ha flere kunder, trenger moderne design, bli synlig på Google..."
                            />
                          </FormField>
                        </div>
                      </Step>

                      {/* Step 3: Kontaktinfo */}
                      <Step>
                        <div className="space-y-1.5 mb-5">
                          <div className="flex items-center gap-2 text-primary">
                            <User size={18} />
                            <h3 className="font-heading font-semibold text-base text-text">
                              Dine kontaktopplysninger
                            </h3>
                          </div>
                          <p className="text-sm text-text-muted/70">
                            Slik at vi kan sende deg forslaget vårt.
                          </p>
                        </div>
                        <div className="space-y-4">
                          <FormField label="Navn">
                            <input
                              type="text"
                              value={formData.navn}
                              onChange={(e) => handleChange('navn', e.target.value)}
                              className={inputClasses}
                              placeholder="Ditt fulle navn"
                            />
                          </FormField>
                          <FormField label="Telefon">
                            <input
                              type="tel"
                              value={formData.telefon}
                              onChange={(e) => handleChange('telefon', e.target.value)}
                              className={inputClasses}
                              placeholder="+47 XXX XX XXX"
                            />
                          </FormField>
                          <FormField label="E-post">
                            <input
                              type="email"
                              value={formData.epost}
                              onChange={(e) => handleChange('epost', e.target.value)}
                              className={inputClasses}
                              placeholder="din@epost.no"
                            />
                          </FormField>
                        </div>
                        <p className="mt-4 text-xs text-text-muted/60">
                          Ingen spam. Ingen forpliktelser.
                        </p>
                      </Step>
                    </Stepper>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <div className="card-elevated rounded-2xl p-6 md:p-8 h-full flex flex-col">
              <p className="text-xs uppercase tracking-widest text-text-muted/60 font-medium">
                Hva skjer etterpå?
              </p>

              <ol className="mt-6 space-y-5 flex-1">
                {sidebarSteps.map((step) => (
                  <li key={step.num} className="flex gap-3.5 items-start">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-bg-accent text-primary text-xs font-heading font-bold flex-shrink-0">
                      {step.num}
                    </span>
                    <span className="text-sm text-text leading-relaxed pt-1.5">
                      {step.text}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 p-4 rounded-xl bg-primary/[0.06] border border-primary/10">
                <p className="text-primary text-sm font-semibold text-center">
                  Betal først når du godkjenner utkastet.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  )
}
