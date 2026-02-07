import Navigation from './components/layout/Navigation'
import Footer from './components/layout/Footer'
import ScrollProgressBar from './components/ui/ScrollProgressBar'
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
  )
}

export default App
