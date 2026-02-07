import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, ArrowRight } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'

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
    bransje: '',
    maal: '',
    eksisterendeNettside: '',
    levering: '',
    budsjett: '',
    navn: '',
    telefon: '',
    epost: ''
  })

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Kontaktforespørsel:', formData)
  }

  return (
    <section id="kontakt" className="py-24 md:py-32 lg:py-40 bg-surface relative overflow-hidden">
      <Container>
        <SectionHeading
          align="center"
          subtitle="Svar på noen få spørsmål – få svar innen 24 timer."
        >
          Få gratis vurdering
        </SectionHeading>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <ScrollReveal variant="fadeUp" className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="card-elevated rounded-2xl p-6 md:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                <FormField label="Bransje">
                  <input
                    type="text"
                    required
                    value={formData.bransje}
                    onChange={(event) => handleChange('bransje', event.target.value)}
                    className={inputClasses}
                    placeholder="F.eks. frisør, rørlegger"
                  />
                </FormField>
                <FormField label="Hovedmål">
                  <input
                    type="text"
                    required
                    value={formData.maal}
                    onChange={(event) => handleChange('maal', event.target.value)}
                    className={inputClasses}
                    placeholder="Flere henvendelser, bli funnet i søk"
                  />
                </FormField>
              </div>

              <div className="mt-4 md:mt-5">
                <FormField label="Nåværende nettside (om du har)">
                  <input
                    type="url"
                    value={formData.eksisterendeNettside}
                    onChange={(event) => handleChange('eksisterendeNettside', event.target.value)}
                    className={inputClasses}
                    placeholder="https://"
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mt-4 md:mt-5">
                <FormField label="Ønsket levering">
                  <input
                    type="text"
                    required
                    value={formData.levering}
                    onChange={(event) => handleChange('levering', event.target.value)}
                    className={inputClasses}
                    placeholder="F.eks. innen 2 uker"
                  />
                </FormField>
                <FormField label="Budsjett">
                  <input
                    type="text"
                    required
                    value={formData.budsjett}
                    onChange={(event) => handleChange('budsjett', event.target.value)}
                    className={inputClasses}
                    placeholder="F.eks. 5 000–15 000"
                  />
                </FormField>
              </div>

              {/* Divider */}
              <div className="h-px bg-border-light my-6" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                <FormField label="Navn">
                  <input
                    type="text"
                    required
                    value={formData.navn}
                    onChange={(event) => handleChange('navn', event.target.value)}
                    className={inputClasses}
                    placeholder="Ditt navn"
                  />
                </FormField>
                <FormField label="Telefon">
                  <input
                    type="tel"
                    required
                    value={formData.telefon}
                    onChange={(event) => handleChange('telefon', event.target.value)}
                    className={inputClasses}
                    placeholder="+47 XXX XX XXX"
                  />
                </FormField>
              </div>

              <div className="mt-4 md:mt-5">
                <FormField label="E-post">
                  <input
                    type="email"
                    required
                    value={formData.epost}
                    onChange={(event) => handleChange('epost', event.target.value)}
                    className={inputClasses}
                    placeholder="din@epost.no"
                  />
                </FormField>
              </div>

              <p className="mt-5 text-xs text-text-muted/60">
                Ingen spam. Ingen forpliktelser.
              </p>

              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-6 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 flex items-center justify-center gap-2.5 glow text-sm"
              >
                <Send size={16} />
                Send og få svar innen 24 timer
                <ArrowRight size={16} />
              </motion.button>
            </form>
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
