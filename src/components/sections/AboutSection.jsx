import { motion } from 'framer-motion'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'

const team = [
  {
    name: 'Nikolai Gabrielsen',
    role: 'Tech & utvikling',
    image: '/images/team/nikolai.jpeg',
  },
  {
    name: 'Mathias Ødegaard',
    role: 'Design & kundekontakt',
    image: '/images/team/mathias.jpg',
  },
  {
    name: 'Sebastian Randen',
    role: 'Strategi & vekst',
    image: '/images/team/sebastian.jpg',
  }
]

export default function AboutSection() {
  return (
    <section id="om" className="py-24 md:py-32 lg:py-40 bg-bg-subtle relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      <Container className="relative z-10">
        <SectionHeading
          align="center"
          subtitle="Et lite team som leverer raskt og personlig."
        >
          Hvem er vi?
        </SectionHeading>

        <div className="max-w-3xl mx-auto">
          <ScrollReveal variant="blurUp">
            <p className="text-body-lg text-text-muted text-center mb-12 md:mb-16">
              Gabrielsen AI lager profesjonelle nettsider for lokale bedrifter som
              har gode anmeldelser, men mangler en nettside. Vi er et lite team fra
              Asker og Bærum som jobber raskt og personlig.
            </p>
          </ScrollReveal>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {team.map((member, index) => (
              <ScrollReveal key={member.name} variant="blurUp" delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="card-elevated rounded-2xl overflow-hidden group"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-bg-subtle">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="text-base font-heading font-semibold text-text">
                      {member.name}
                    </h3>
                    <p className="text-xs text-text-muted mt-1">
                      {member.role}
                    </p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
