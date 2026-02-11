import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'

import { packages } from '../../data/pricing'

export default function PricingSection() {
  return (
    <section id="priser" className="py-20 md:py-24 lg:py-32 relative overflow-hidden">
      {/* Soft gradient backdrop for glass effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none" aria-hidden />

      <Container className="relative z-10">
        <SectionHeading
          align="center"
        >
          Pris etter ambisjon
        </SectionHeading>

        {/* Pricing Cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {packages.map((pkg, index) => (
            <ScrollReveal key={pkg.id} variant="blurUp" delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl p-6 md:p-8 h-full flex flex-col transition-all duration-500 backdrop-blur-xl backdrop-saturate-150 ${pkg.highlighted
                  ? 'bg-white/70 border border-white/40 shadow-[0_0_0_1px_rgba(255,255,255,0.5),0_8px_32px_rgba(37,99,235,0.15),0_2px_8px_rgba(15,23,42,0.04)]'
                  : 'bg-white/60 border border-white/30 shadow-[0_1px_2px_rgba(255,255,255,0.4),0_4px_24px_rgba(15,23,42,0.06)]'
                  }`}
              >
                {/* Highlighted gradient top border */}
                {pkg.highlighted && (
                  <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
                )}

                {/* Badge */}
                <span
                  className={`inline-block self-start px-3 py-1 rounded-full text-xs font-semibold mb-6 ${pkg.highlighted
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
                    + {pkg.monthly} kr/mnd {pkg.monthlyLabel || 'drift og vedlikehold'}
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
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 inline-flex items-center justify-center gap-2 ${pkg.highlighted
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


      </Container>
    </section>
  )
}
