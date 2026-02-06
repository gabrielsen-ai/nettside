import Navigation from './components/layout/Navigation'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import FeaturesSection from './components/sections/FeaturesSection'
import HowItWorksSection from './components/sections/HowItWorksSection'
import AboutSection from './components/sections/AboutSection'
import PricingSection from './components/sections/PricingSection'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Navigation />

      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AboutSection />
        <PricingSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
