import { motion } from 'framer-motion'
import { Smartphone, Search, Zap, Sparkles } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'

const features = [
  {
    icon: Smartphone,
    title: 'Responsivt design',
    description: 'Ser bra ut på alle enheter – mobil, nettbrett og desktop.'
  },
  {
    icon: Search,
    title: 'Søkemotoroptimalisert',
    description: 'Bli funnet på Google når kunder søker etter din type bedrift.'
  },
  {
    icon: Zap,
    title: 'Lynrask',
    description: 'Raske lastetider som gir god brukeropplevelse og bedre rangering.'
  },
  {
    icon: Sparkles,
    title: 'AI-drevet',
    description: 'Bygget med moderne teknologi for best mulig resultat.'
  }
]

export default function FeaturesSection() {
  return (
    <section id="tjenester" className="py-24 md:py-32 lg:py-40 bg-bg relative">
      <Container>
        <SectionHeading
          align="center"
          subtitle="Alt fra design til hosting – vi tar oss av hele prosessen."
        >
          Alt du trenger for å bli synlig på nett
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-8">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} variant="fadeUp" delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl p-8 h-full group hover:glow transition-shadow duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
                  <feature.icon size={26} className="text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-heading font-semibold text-text mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
