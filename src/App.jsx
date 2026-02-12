import { useState, useEffect } from 'react'
import Footer from './components/layout/Footer'
import ScrollProgressBar from './components/ui/ScrollProgressBar'
import Plasma from './components/animations/Plasma'
import HeroSection from './components/sections/HeroSection'
import FeaturesSection from './components/sections/FeaturesSection'

import BetalingSection from './components/sections/BetalingSection'
import ContactSection from './components/sections/ContactSection'
import LogoSection from './components/sections/LogoSection'
import AboutSection from './components/sections/AboutSection'
import PaymentResultOverlay from './components/ui/PaymentResultOverlay'

function App() {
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
    <div className="min-h-screen bg-bg">
      {/* Fixed plasma background – single instance for the whole site */}
      <div className="fixed inset-0 z-0">
        <Plasma
          color="#2563EB"
          speed={0.4}
          scale={1}
          opacity={0.45}
          mouseInteractive={false}
        />
      </div>

      {/* All content above plasma */}
      <div className="relative z-10">
        <ScrollProgressBar />

        <main>
          <HeroSection />
          <FeaturesSection />

          <ContactSection />
          <LogoSection />
          <BetalingSection />
          <AboutSection />
        </main>

        <Footer />
      </div>

      {/* Payment result overlay */}
      <PaymentResultOverlay
        status={paymentStatus}
        onClose={() => setPaymentStatus(null)}
      />
    </div>
  )
}

export default App
