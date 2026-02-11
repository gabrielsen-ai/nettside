import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, Building2, HelpCircle, User, Loader2, Check } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import LogoSection from './LogoSection'
import ScrollReveal from '../animations/ScrollReveal'
import Stepper, { Step } from '../ui/Stepper'
import { supabase } from '../../lib/supabase'
import { packages } from '../../data/pricing'

const inputClasses = `
  w-full px-4 py-3.5 rounded-xl border border-border-light bg-bg-subtle
  text-text text-sm placeholder:text-text-muted/40
  focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10
  outline-none transition-all duration-300
`.trim()

function FormField({ label, required, children }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text">
        {label}
        {required && <span className="text-primary ml-1">*</span>}
      </label>
      {children}
    </div>
  )
}

const pakkeOptions = packages.map(pkg => ({
  id: pkg.id,
  name: pkg.name,
  oneTime: `${pkg.oneTime} kr`,
  price: `${pkg.monthly} kr/mnd`
}))

export default function ContactSection() {
  const [formData, setFormData] = useState({
    bedriftsnavn: '',
    hvorfor: '',
    pakke: '',
    navn: '',
    telefon: '',
    epost: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const formCardRef = useRef(null)
  const telefonRef = useRef(null)
  const epostRef = useRef(null)

  const clickNextButton = () => {
    const btn = formCardRef.current?.querySelector('button.bg-primary')
    if (btn) btn.click()
  }

  const handleInputKeyDown = (e, nextRef) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (nextRef?.current) {
        nextRef.current.focus()
      } else {
        clickNextButton()
      }
    }
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      if (!supabase) throw new Error('Kontaktskjemaet er midlertidig utilgjengelig.')

      const { error } = await supabase
        .from('contact_submissions')
        .insert({
          bedriftsnavn: formData.bedriftsnavn,
          hvorfor: formData.hvorfor,
          pakke: formData.pakke || null,
          navn: formData.navn,
          telefon: formData.telefon,
          epost: formData.epost,
        })

      if (error) throw error

      // Fire-and-forget: send e-postvarsling via Edge Function
      supabase.functions.invoke('send-notification', {
        body: formData,
      }).catch(() => { })

      setFormData({
        bedriftsnavn: '',
        hvorfor: '',
        pakke: '',
        navn: '',
        telefon: '',
        epost: ''
      })
      setIsSubmitted(true)
    } catch (err) {
      console.error('Innsending feilet:', err)
      setSubmitError('Noe gikk galt. Vennligst prøv igjen, eller kontakt oss direkte.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="kontakt" className="py-20 md:py-24 lg:py-32 relative overflow-hidden">
      <Container>
        <SectionHeading
          align="center"
          subtitle="Fortell, så ringer vi deg på et døgn."
        >
          Få gratis vurdering
        </SectionHeading>

        <div className="max-w-3xl mx-auto">
          <ScrollReveal variant="fadeUp">
            <div ref={formCardRef} className="card-elevated rounded-2xl overflow-hidden">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center justify-center py-20 px-8 text-center"
                  >
                    {/* Animated checkmark circle */}
                    <div className="relative mb-6">
                      {/* Pulsing ring */}
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.6, opacity: 0 }}
                        transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-full bg-accent-green/20"
                      />
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.3, opacity: 0 }}
                        transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-full bg-accent-green/30"
                      />

                      {/* Circle background */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 0.1 }}
                        className="w-20 h-20 rounded-full bg-accent-green/10 flex items-center justify-center"
                      >
                        {/* Animated SVG checkmark */}
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                          <motion.circle
                            cx="20"
                            cy="20"
                            r="18"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            className="text-accent-green"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.5, delay: 0.3, ease: 'easeInOut' }}
                          />
                          <motion.path
                            d="M12 20.5L17.5 26L28 15"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-accent-green"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.4, delay: 0.7, ease: 'easeOut' }}
                          />
                        </svg>
                      </motion.div>
                    </div>

                    <motion.h3
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.9 }}
                      className="text-xl font-heading font-bold text-text mb-2"
                    >
                      Skjemaet er sendt inn!
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 1.05 }}
                      className="text-sm text-text-muted max-w-sm mb-6"
                    >
                      Takk for henvendelsen. Vi svarer deg innen 24 timer med et konkret forslag.
                    </motion.p>
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 1.3 }}
                      onClick={() => setIsSubmitted(false)}
                      className="text-sm text-primary font-medium hover:underline underline-offset-4 cursor-pointer"
                    >
                      Send en ny forespørsel
                    </motion.button>
                  </motion.div>
                ) : isSubmitting ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 px-8 text-center"
                  >
                    <Loader2 size={40} className="text-primary animate-spin mb-4" />
                    <p className="text-sm text-text-muted">Sender inn forespørselen din...</p>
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
                          <FormField label="Bedriftsnavn" required>
                            <input
                              type="text"
                              value={formData.bedriftsnavn}
                              onChange={(e) => handleChange('bedriftsnavn', e.target.value)}
                              onKeyDown={(e) => handleInputKeyDown(e)}
                              className={inputClasses}
                              placeholder="Hansen Rørlegger AS"
                              required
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
                        <div className="space-y-5">
                          <FormField label="Fortell kort">
                            <textarea
                              value={formData.hvorfor}
                              onChange={(e) => handleChange('hvorfor', e.target.value)}
                              className={`${inputClasses} resize-none`}
                              rows={4}
                              placeholder="Vil ha flere kunder, trenger moderne design, bli synlig på Google..."
                            />
                          </FormField>

                          <FormField label="Hvilken pakke er du interessert i?" required>
                            <div className="grid grid-cols-3 gap-3">
                              {pakkeOptions.map((option) => {
                                const isSelected = formData.pakke === option.id
                                return (
                                  <button
                                    key={option.id}
                                    type="button"
                                    onClick={() =>
                                      handleChange('pakke', isSelected ? '' : option.id)
                                    }
                                    className={`relative flex flex-col items-center gap-1 rounded-xl border px-3 py-3.5 text-center transition-all duration-200 cursor-pointer ${isSelected
                                      ? 'border-primary bg-primary/[0.06] ring-2 ring-primary/20'
                                      : 'border-border-light bg-bg-subtle hover:border-primary/30 hover:bg-white'
                                      }`}
                                  >
                                    {isSelected && (
                                      <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                                        <Check size={10} className="text-white" strokeWidth={3} />
                                      </span>
                                    )}
                                    <span className={`text-sm font-semibold ${isSelected ? 'text-primary' : 'text-text'}`}>
                                      {option.name}
                                    </span>
                                    <span className="text-[11px] font-medium text-text-muted">
                                      {option.oneTime}
                                    </span>
                                    <span className="text-[11px] text-text-muted/70">
                                      + {option.price}
                                    </span>
                                  </button>
                                )
                              })}
                            </div>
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
                          <FormField label="Navn" required>
                            <input
                              type="text"
                              value={formData.navn}
                              onChange={(e) => handleChange('navn', e.target.value)}
                              onKeyDown={(e) => handleInputKeyDown(e, telefonRef)}
                              className={inputClasses}
                              placeholder="Ditt fulle navn"
                              required
                            />
                          </FormField>
                          <FormField label="Telefon" required>
                            <input
                              ref={telefonRef}
                              type="tel"
                              value={formData.telefon}
                              onChange={(e) => handleChange('telefon', e.target.value)}
                              onKeyDown={(e) => handleInputKeyDown(e, epostRef)}
                              className={inputClasses}
                              placeholder="+47 XXX XX XXX"
                              required
                            />
                          </FormField>
                          <FormField label="E-post" required>
                            <input
                              ref={epostRef}
                              type="email"
                              value={formData.epost}
                              onChange={(e) => handleChange('epost', e.target.value)}
                              onKeyDown={(e) => handleInputKeyDown(e)}
                              className={inputClasses}
                              placeholder="din@epost.no"
                              required
                            />
                          </FormField>
                        </div>

                        {submitError && (
                          <p className="mt-4 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-2.5">
                            {submitError}
                          </p>
                        )}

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
        </div>

        <LogoSection />
      </Container>
    </section>
  )
}
