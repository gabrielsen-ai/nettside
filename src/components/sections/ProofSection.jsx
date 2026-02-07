import { motion } from 'framer-motion'
import { ArrowUpRight, PhoneCall, MousePointerClick, FileText } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'

const testimonials = [
  {
    quote: 'Placeholder: Vi fikk flere henvendelser første uke.',
    name: 'Kunde, bransje'
  },
  {
    quote: 'Placeholder: Nå ser vi profesjonelle ut på nett.',
    name: 'Kunde, bransje'
  },
  {
    quote: 'Placeholder: Enkel prosess og rask levering.',
    name: 'Kunde, bransje'
  }
]

const metrics = [
  {
    icon: PhoneCall,
    label: 'Samtaler',
    description: 'Hvor mange som ringer direkte fra siden.'
  },
  {
    icon: MousePointerClick,
    label: 'Klikk',
    description: 'Klikk på kontaktknapper og forespørsler.'
  },
  {
    icon: FileText,
    label: 'Skjema',
    description: 'Antall innsendte skjemaer.'
  }
]

const galleryItems = [
  {
    id: 1,
    image: '/teknologi/hero-bg.jpg',
    alt: 'Utviklingsmiljø med skjermer og kode'
  },
  {
    id: 2,
    image: '/teknologi/proof-2.jpg',
    alt: 'Moderne arbeidsstasjon'
  },
  {
    id: 3,
    image: '/teknologi/proof-3.jpg',
    alt: 'Serverrom og IT-infrastruktur'
  }
]

export default function ProofSection() {
  return (
    <section id="resultater" className="py-24 md:py-32 lg:py-40 bg-bg relative">
      <Container>
        <SectionHeading
          align="center"
          subtitle="Resultater du kan vise til – bytt til ekte tall når de er klare."
        >
          Resultater
        </SectionHeading>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          <ScrollReveal variant="fadeUp">
            <div className="glass rounded-2xl p-8 h-full">
              <p className="text-sm uppercase tracking-widest text-text-muted">
                Før / Etter galleri
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {galleryItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-border bg-white/70 p-4"
                  >
                    <div className="flex items-center justify-between text-xs text-text-muted">
                      <span>Før</span>
                      <ArrowUpRight size={14} />
                      <span className="text-primary">Etter</span>
                    </div>
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="mt-4 h-20 w-full rounded-lg object-cover border border-border"
                    />
                    <p className="mt-3 text-xs text-text-muted">
                      Placeholder case #{item.id}. TODO: legg inn ekte før/etter.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <div className="glass rounded-2xl p-8 h-full">
              <p className="text-sm uppercase tracking-widest text-text-muted">
                Sånn måler vi suksess
              </p>
              <div className="mt-6 space-y-4">
                {metrics.map((metric) => (
                  <div key={metric.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <metric.icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text">{metric.label}</p>
                      <p className="text-sm text-text-muted">{metric.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="max-w-5xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <ScrollReveal key={item.name} variant="fadeUp" delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl p-6 h-full"
              >
                <p className="text-text-muted text-sm leading-relaxed">
                  “{item.quote}”
                </p>
                <p className="mt-4 text-sm font-semibold text-text">{item.name}</p>
                <p className="text-xs text-text-muted">TODO: bytt til ekte testimonial</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
