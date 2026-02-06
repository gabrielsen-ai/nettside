import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Send } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'
import { easeOutExpo } from '../../utils/animations'

const packages = [
  {
    id: 'forstegang',
    name: 'Førstegang',
    price: '500',
    badge: 'Prøv en måned',
    description: 'Perfekt for å teste hvordan en nettside fungerer for din bedrift.',
    features: [
      'Responsiv nettside',
      '1 måneds hosting',
      'Enkel kontaktside',
      'Mobiltilpasset'
    ],
    cta: 'Prøv nå',
    highlighted: false
  },
  {
    id: 'profesjonell',
    name: 'Profesjonell',
    price: '3 000',
    badge: 'Mest populær',
    description: 'En fast nettside som kan stå ut bedriftens levetid.',
    features: [
      'Alt i Førstegang',
      'SEO-optimalisert',
      'Flere sider',
      'Google My Business',
      'Livstids hosting',
      'Prioritert support'
    ],
    cta: 'Velg Profesjonell',
    highlighted: true
  }
]

export default function PricingSection() {
  const [selectedPackage, setSelectedPackage] = useState('')
  const [formData, setFormData] = useState({
    bedrift: '',
    kontaktperson: '',
    telefon: '',
    epost: '',
    beskrivelse: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showForm, setShowForm] = useState(false)

  const handleSelectPackage = (pkgId) => {
    setSelectedPackage(pkgId)
    setShowForm(true)
    setTimeout(() => {
      document.getElementById('bestillingsskjema')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 100)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Bestilling:', { pakke: selectedPackage, ...formData })
    setIsSubmitted(true)
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <section id="priser" className="py-24 md:py-32 lg:py-40 bg-surface relative overflow-hidden">
      <Container>
        <SectionHeading
          align="center"
          subtitle="Enkle priser uten skjulte kostnader. Velg den pakken som passer deg."
        >
          Velg din pakke
        </SectionHeading>

        {/* Pricing Cards */}
        <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {packages.map((pkg, index) => (
            <ScrollReveal key={pkg.id} variant="scaleUp" delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className={`relative rounded-2xl p-8 h-full flex flex-col ${
                  pkg.highlighted
                    ? 'bg-white border-2 border-primary glow-strong'
                    : 'glass border border-border'
                }`}
              >
                {/* Badge */}
                <span
                  className={`inline-block self-start px-3 py-1 rounded-full text-xs font-semibold mb-6 ${
                    pkg.highlighted
                      ? 'bg-primary text-white'
                      : 'bg-primary-light text-primary'
                  }`}
                >
                  {pkg.badge}
                </span>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-4xl md:text-5xl font-heading font-bold text-text">
                    {pkg.price}
                  </span>
                  <span className="text-text-muted ml-2">kr</span>
                </div>

                {/* Description */}
                <p className="text-text-muted mb-8">{pkg.description}</p>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check size={18} className="text-accent-green mt-0.5 flex-shrink-0" />
                      <span className="text-text text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSelectPackage(pkg.id)}
                  className={`w-full py-3.5 rounded-xl font-semibold transition-colors duration-300 ${
                    pkg.highlighted
                      ? 'bg-primary text-white hover:bg-primary-dark'
                      : 'bg-bg text-text hover:bg-primary hover:text-white'
                  }`}
                >
                  {pkg.cta}
                </motion.button>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Order Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              id="bestillingsskjema"
              initial={{ opacity: 0, y: 30, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 30, height: 0 }}
              transition={{ duration: 0.5, ease: easeOutExpo }}
              className="max-w-2xl mx-auto mt-16"
            >
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: easeOutExpo }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent-green/10 flex items-center justify-center"
                    >
                      <Check size={32} className="text-accent-green" />
                    </motion.div>
                    <h3 className="text-2xl font-heading font-bold text-text mb-3">
                      Takk for bestillingen!
                    </h3>
                    <p className="text-text-muted">
                      Vi tar kontakt med deg innen 24 timer for å komme i gang.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="glass rounded-2xl p-8 md:p-10"
                  >
                    <h3 className="text-xl font-heading font-semibold text-text mb-2">
                      Bestill nettside
                    </h3>
                    <p className="text-text-muted text-sm mb-8">
                      Fyll ut skjemaet, så tar vi kontakt.
                    </p>

                    {/* Package selector */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-text mb-2">Pakke</label>
                      <div className="flex gap-3">
                        {packages.map((pkg) => (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setSelectedPackage(pkg.id)}
                            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                              selectedPackage === pkg.id
                                ? 'bg-primary text-white'
                                : 'bg-bg text-text-muted hover:bg-primary-light hover:text-primary'
                            }`}
                          >
                            {pkg.name} ({pkg.price} kr)
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Form fields */}
                    <div className="space-y-5">
                      <div>
                        <label htmlFor="bedrift" className="block text-sm font-medium text-text mb-1.5">
                          Bedriftsnavn
                        </label>
                        <input
                          id="bedrift"
                          type="text"
                          required
                          value={formData.bedrift}
                          onChange={(e) => handleInputChange('bedrift', e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text"
                          placeholder="Ditt firmanavn"
                        />
                      </div>

                      <div>
                        <label htmlFor="kontaktperson" className="block text-sm font-medium text-text mb-1.5">
                          Kontaktperson
                        </label>
                        <input
                          id="kontaktperson"
                          type="text"
                          required
                          value={formData.kontaktperson}
                          onChange={(e) => handleInputChange('kontaktperson', e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text"
                          placeholder="Ditt navn"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="telefon" className="block text-sm font-medium text-text mb-1.5">
                            Telefon
                          </label>
                          <input
                            id="telefon"
                            type="tel"
                            required
                            value={formData.telefon}
                            onChange={(e) => handleInputChange('telefon', e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text"
                            placeholder="+47 XXX XX XXX"
                          />
                        </div>
                        <div>
                          <label htmlFor="epost" className="block text-sm font-medium text-text mb-1.5">
                            E-post
                          </label>
                          <input
                            id="epost"
                            type="email"
                            required
                            value={formData.epost}
                            onChange={(e) => handleInputChange('epost', e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text"
                            placeholder="din@epost.no"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="beskrivelse" className="block text-sm font-medium text-text mb-1.5">
                          Kort om bedriften
                        </label>
                        <textarea
                          id="beskrivelse"
                          rows={3}
                          value={formData.beskrivelse}
                          onChange={(e) => handleInputChange('beskrivelse', e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-text resize-none"
                          placeholder="Hva driver bedriften med? Hva ønsker du på nettsiden?"
                        />
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full mt-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 glow"
                    >
                      <Send size={18} />
                      Bestill nå
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  )
}
