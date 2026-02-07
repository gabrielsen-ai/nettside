import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'

const packages = [
  {
    id: 'basis',
    name: 'Basis',
    oneTime: '3 000',
    monthly: '500',
    badge: 'Lav terskel',
    description: 'Kom raskt i gang med en side som samler henvendelser.',
    features: [
      '1 side',
      'Mobiltilpasset og rask',
      'Kontaktskjema',
      'Blir funnet i søk (grunnpakke)',
      '1 revisjonsrunde'
    ],
    cta: 'Velg Basis',
    highlighted: false
  },
  {
    id: 'vekst',
    name: 'Vekst',
    oneTime: '8 000',
    monthly: '700',
    badge: 'Mest populær',
    description: 'For lokale bedrifter som vil bli valgt oftere i sitt område.',
    features: [
      'Opptil 5 sider',
      'Synlig når folk søker lokalt',
      'Vi setter opp firmaprofilen så du vises i kartet',
      '2 revisjonsrunder',
      'Prioritert support'
    ],
    cta: 'Velg Vekst',
    highlighted: true
  },
  {
    id: 'totalt',
    name: 'Totalt',
    oneTime: '15 000',
    monthly: '1 000',
    badge: 'Premium',
    description: 'Maksimal synlighet og flere henvendelser med løpende forbedring.',
    features: [
      '8–12 sider',
      'Hjelp med tekst som selger',
      'Oppsett som gjør det lett å ta kontakt',
      'Vi måler hvor mange som ringer og sender skjema',
      '4 revisjoner',
      'Kvartalsvis forbedring'
    ],
    cta: 'Velg Totalt',
    highlighted: false
  }
]

export default function PricingSection() {
  return (
    <section id="priser" className="py-24 md:py-32 lg:py-40 bg-bg-subtle relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      <Container className="relative z-10">
        <SectionHeading
          align="center"
          subtitle="Tre nivåer med tydelig verdi og fast pris."
        >
          Priser som gir mening
        </SectionHeading>

        {/* Pricing Cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {packages.map((pkg, index) => (
            <ScrollReveal key={pkg.id} variant="blurUp" delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl p-6 md:p-8 h-full flex flex-col transition-shadow duration-500 ${
                  pkg.highlighted
                    ? 'bg-white border border-primary/20 shadow-[0_0_0_1px_rgba(37,99,235,0.08),0_4px_32px_rgba(37,99,235,0.1),0_1px_4px_rgba(15,23,42,0.04)]'
                    : 'bg-white border border-border-light shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_16px_rgba(15,23,42,0.04)]'
                }`}
              >
                {/* Highlighted gradient top border */}
                {pkg.highlighted && (
                  <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
                )}

                {/* Badge */}
                <span
                  className={`inline-block self-start px-3 py-1 rounded-full text-xs font-semibold mb-6 ${
                    pkg.highlighted
                      ? 'bg-primary text-white'
                      : 'bg-bg-accent text-primary'
                  }`}
                >
                  {pkg.badge}
                </span>

                {/* Package name */}
                <h3 className="text-lg font-heading font-semibold text-text mb-4">
                  {pkg.name}
                </h3>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl md:text-4xl font-heading font-bold text-text tabular-nums">
                      {pkg.oneTime}
                    </span>
                    <span className="text-sm text-text-muted">kr engangs</span>
                  </div>
                  <p className="text-sm text-text-muted mt-1.5">
                    + {pkg.monthly} kr/mnd drift og vedlikehold
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-text-muted mb-6 leading-relaxed">{pkg.description}</p>

                {/* Divider */}
                <div className="h-px bg-border-light mb-6" />

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-accent-green/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={12} className="text-accent-green" strokeWidth={2.5} />
                      </div>
                      <span className="text-text text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="#kontakt"
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 inline-flex items-center justify-center gap-2 ${
                    pkg.highlighted
                      ? 'bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md'
                      : 'bg-bg-subtle text-text hover:bg-primary hover:text-white border border-border-light hover:border-primary'
                  }`}
                >
                  {pkg.cta}
                  <ArrowRight size={15} />
                </motion.a>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Info boxes */}
        <div className="max-w-4xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <div className="card-elevated rounded-2xl p-6">
              <p className="text-xs uppercase tracking-widest text-text-muted/60 font-medium">Pris-anker</p>
              <p className="mt-3 text-sm text-text leading-relaxed">
                Byråprosjekter starter ofte langt høyere. Her får du fast pris og rask levering.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.15}>
            <div className="card-elevated rounded-2xl p-6">
              <p className="text-xs uppercase tracking-widest text-text-muted/60 font-medium">Kostnaden ved å stå uten</p>
              <p className="mt-3 text-sm text-text leading-relaxed">
                Tapte henvendelser hver måned. En nettside som gir kontakt betaler seg raskt.
              </p>
            </div>
          </ScrollReveal>
        </div>

      </Container>
    </section>
  )
}
