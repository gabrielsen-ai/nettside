import { Users, Search, Award, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../animations/SpotlightCard'
import ScrollReveal from '../animations/ScrollReveal'

const items = [
  {
    id: 1,
    icon: <Users size={28} className="text-primary" strokeWidth={1.5} />,
    title: 'Flere kunder',
    description: 'Gjør nettsiden din til en maskin som skaper nye henvendelser hver uke.',
  },
  {
    id: 2,
    icon: <Search size={28} className="text-primary" strokeWidth={1.5} />,
    title: 'Synlig på Google',
    description: 'Bli funnet når kundene dine faktisk søker etter tjenestene dine.',
  },
  {
    id: 3,
    icon: <Award size={28} className="text-primary" strokeWidth={1.5} />,
    title: 'Autoritet i din bransje',
    description: 'Posisjonér deg som det naturlige førstevalget lokalt.',
  },
  {
    id: 4,
    icon: <Clock size={28} className="text-primary" strokeWidth={1.5} />,
    title: 'Jobber for deg 24/7',
    description: 'Nettsiden din selger – selv når du ikke er på jobb.',
  },
]

export default function FeaturesSection() {
  return (
    <section id="du-far" className="py-20 md:py-24 lg:py-32 relative">
      <Container className="relative z-10 px-4">
        <SectionHeading align="center" subtitle="Alt du trenger for å lykkes på nett.">
          Du får
        </SectionHeading>
        <div className="max-w-4xl mx-auto grid grid-cols-2 gap-5 lg:gap-6">
          {items.map((item, index) => (
            <ScrollReveal key={item.id} variant="blurUp" delay={index * 0.12}>
              <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                <SpotlightCard className="p-8 flex flex-col items-center text-center gap-4" spotlightColor="rgba(37, 99, 235, 0.15)">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 ring-1 ring-primary/5 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                </SpotlightCard>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
