import Navigation from './components/layout/Navigation'
import Footer from './components/layout/Footer'
import ScrollProgressBar from './components/ui/ScrollProgressBar'
import Plasma from './components/animations/Plasma'
import HeroSection from './components/sections/HeroSection'
import FeaturesSection from './components/sections/FeaturesSection'
import HowItWorksSection from './components/sections/HowItWorksSection'
import PricingSection from './components/sections/PricingSection'
import GuaranteeSection from './components/sections/GuaranteeSection'
import ContactSection from './components/sections/ContactSection'
import AboutSection from './components/sections/AboutSection'

function App() {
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
        <Navigation />

        <main>
          <HeroSection />
          <FeaturesSection />
          <HowItWorksSection />
          <PricingSection />
          <GuaranteeSection />
          <ContactSection />
          <AboutSection />
        </main>

        <Footer />
      </div>
    </div>
  )
}

export default App
