import { motion } from 'framer-motion'
import { MessageSquare, Search, Zap, Target } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'

const features = [
  {
    icon: MessageSquare,
    title: 'Flere henvendelser',
  },
  {
    icon: Search,
    title: 'Synlig når folk søker',
  },
  {
    icon: Zap,
    title: 'Rask mobilside',
  },
  {
    icon: Target,
    title: 'Flere ja og bedre pris',
  }
]

export default function FeaturesSection() {
  return (
    <section id="du-far" className="py-24 md:py-32 lg:py-40 relative">

      <Container className="relative z-10">
        <SectionHeading
          align="center"
          subtitle="Resultat først. Du får en nettside som jobber for deg."
        >
          Du får
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} variant="blurUp" delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="card-elevated rounded-2xl p-6 md:p-8 h-full flex flex-col group"
              >
                {/* Icon with glow */}
                <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center mb-5 md:mb-6">
                  <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <feature.icon size={22} className="text-white relative z-10" strokeWidth={1.5} />
                </div>

                <h3 className="text-base md:text-lg font-heading font-semibold text-text">
                  {feature.title}
                </h3>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
