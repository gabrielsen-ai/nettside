import { useState, useEffect } from 'react'
import HeroSection from '../components/sections/HeroSection'
import FeaturesSection from '../components/sections/FeaturesSection'
import ContactSection from '../components/sections/ContactSection'
import LogoSection from '../components/sections/LogoSection'
import BetalingSection from '../components/sections/BetalingSection'
import AboutSection from '../components/sections/AboutSection'
import PaymentResultOverlay from '../components/ui/PaymentResultOverlay'

export default function HomePage() {
  const [paymentStatus, setPaymentStatus] = useState(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const betaling = params.get('betaling')
    if (betaling === 'vellykket' || betaling === 'avbrutt') {
      setPaymentStatus(betaling)
      window.history.replaceState({}, '', window.location.pathname)
    }
  }, [])

  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ContactSection />
      <LogoSection />
      <BetalingSection />
      <AboutSection />

      <PaymentResultOverlay
        status={paymentStatus}
        onClose={() => setPaymentStatus(null)}
      />
    </>
  )
}
