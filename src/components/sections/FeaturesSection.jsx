import React from 'react'
import { MessageSquare, Search, Zap, Target } from 'lucide-react'
import Container from '../layout/Container'
import Carousel from '../animations/Carousel'

const items = [
  {
    id: 1,
    icon: <MessageSquare size={80} className="text-primary" strokeWidth={1.5} />,
    title: 'Flere henvendelser',
    description: 'Få flere kunder til å ta kontakt gjennom en optimalisert nettside.',
  },
  {
    id: 2,
    icon: <Search size={80} className="text-primary" strokeWidth={1.5} />,
    title: 'Synlig når folk søker',
    description: 'Bli funnet på Google når potensielle kunder søker etter dine tjenester.',
  },
  {
    id: 3,
    icon: <Zap size={80} className="text-primary" strokeWidth={1.5} />,
    title: 'Rask mobilside',
    description: 'Lynrask nettside som fungerer perfekt på alle enheter.',
  },
  {
    id: 4,
    icon: <Target size={80} className="text-primary" strokeWidth={1.5} />,
    title: 'Flere ja og bedre pris',
    description: 'Øk konverteringen og få bedre betalt for dine tjenester.',
  },
]

export default function FeaturesSection() {
  const [carouselWidth, setCarouselWidth] = React.useState(400)

  React.useEffect(() => {
    const updateWidth = () => {
      // Mobile: full width minus padding, Desktop: max 400px
      const width = Math.min(400, window.innerWidth - 48)
      setCarouselWidth(width)
    }

    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  return (
    <section id="du-far" className="py-24 md:py-32 lg:py-40 relative">
      <Container className="relative z-10 flex justify-center px-4">
        <Carousel
          items={items}
          baseWidth={carouselWidth}
          autoplay={true}
          autoplayDelay={2000}
          pauseOnHover={true}
          loop={true}
          round={true}
        />
      </Container>
    </section>
  )
}
