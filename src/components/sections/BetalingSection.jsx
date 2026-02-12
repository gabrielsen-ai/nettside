import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, Lock, Loader2, CreditCard } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'
import SpotlightCard from '../animations/SpotlightCard'
import ShinyText from '../animations/ShinyText'
import StarBorder from '../animations/StarBorder'
import ClickSpark from '../animations/ClickSpark'
import useCountUp from '../../hooks/useCountUp'
import { supabase } from '../../lib/supabase'
import { packages } from '../../data/pricing'
import { easeOutExpo, viewportSettings } from '../../utils/animations'

function AnimatedPrice({ value, trigger }) {
  const formatted = useCountUp(value, trigger)
  return <>{formatted}</>
}

const featureVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.06, duration: 0.4, ease: easeOutExpo },
  }),
}

function PackageCard({ pkg, index }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const cardRef = useRef(null)
  const inView = useInView(cardRef, { once: true, margin: '-80px' })

  const handleCheckout = async () => {
    setError(null)
    setLoading(true)

    try {
      if (!supabase) {
        throw new Error('Betalingstjeneste ikke tilgjengelig.')
      }

      const { data, error: fnError } = await supabase.functions.invoke('create-checkout', {
        body: { packageId: pkg.id },
      })

      if (fnError) throw fnError
      if (!data?.url) throw new Error('Kunne ikke opprette betalingsøkt.')

      window.location.href = data.url
    } catch (err) {
      setError(err.message || 'Noe gikk galt. Prøv igjen.')
      setLoading(false)
    }
  }

  const card = (
    <SpotlightCard
      className="h-full"
      spotlightColor={pkg.highlighted ? 'rgba(37, 99, 235, 0.3)' : 'rgba(37, 99, 235, 0.2)'}
    >
      <div ref={cardRef} className="p-6 md:p-8 h-full flex flex-col">
        {/* Badge with ShinyText */}
        <span
          className={`inline-block self-start px-3 py-1 rounded-full text-xs font-semibold mb-6 ${
            pkg.highlighted
              ? 'bg-primary text-white'
              : 'bg-bg-accent text-primary'
          }`}
        >
          <ShinyText shimmerWidth={60} speed={4}>
            {pkg.badge}
          </ShinyText>
        </span>

        {/* Package name */}
        <h3 className="text-lg font-heading font-semibold text-text mb-4">
          {pkg.name}
        </h3>

        {/* Animated price */}
        <div className="mb-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl md:text-4xl font-heading font-bold text-text tabular-nums">
              <AnimatedPrice value={pkg.oneTimeRaw} trigger={inView} />
            </span>
            <span className="text-sm text-text-muted">kr engangs</span>
          </div>
          <p className="text-sm text-text-muted mt-1.5">
            + <AnimatedPrice value={pkg.monthlyRaw} trigger={inView} /> kr/mnd{' '}
            {pkg.monthlyLabel || 'drift og vedlikehold'}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-text-muted mb-6 leading-relaxed">{pkg.description}</p>

        {/* Divider */}
        <div className="h-px bg-border-light mb-6" />

        {/* Staggered features */}
        <ul className="space-y-3 mb-8 flex-1">
          {pkg.features.map((feature, i) => (
            <motion.li
              key={feature}
              custom={i}
              variants={featureVariants}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              className="flex items-start gap-3"
            >
              <div className="w-5 h-5 rounded-full bg-accent-green/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check size={12} className="text-accent-green" strokeWidth={2.5} />
              </div>
              <span className="text-text text-sm leading-relaxed">{feature}</span>
            </motion.li>
          ))}
        </ul>

        {/* Error message */}
        {error && (
          <p className="text-sm text-red-600 mb-3 text-center">{error}</p>
        )}

        {/* Pay button with ClickSpark */}
        <ClickSpark sparkColor={pkg.highlighted ? '#ffffff' : '#2563EB'}>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCheckout}
            disabled={loading}
            className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 inline-flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${
              pkg.highlighted
                ? 'bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md'
                : 'bg-bg-subtle text-text hover:bg-primary hover:text-white border border-border-light hover:border-primary'
            }`}
          >
            {loading ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                Forbereder...
              </>
            ) : (
              <>
                <CreditCard size={15} />
                Betal nå
              </>
            )}
          </motion.button>
        </ClickSpark>
      </div>
    </SpotlightCard>
  )

  return (
    <ScrollReveal variant="blurUp" delay={index * 0.1}>
      {pkg.highlighted ? (
        <StarBorder color="rgba(37, 99, 235, 0.5)" speed={4}>
          {card}
        </StarBorder>
      ) : (
        card
      )}
    </ScrollReveal>
  )
}

export default function BetalingSection() {
  return (
    <section id="betaling" className="py-20 md:py-24 lg:py-32 relative overflow-hidden">
      <Container className="relative z-10">
        <SectionHeading
          align="center"
          subtitle="Betal enkelt og sikkert med Stripe. Engangsbetaling for oppstart og månedlig abonnement settes opp i én enkel betaling."
        >
          Kom i gang
        </SectionHeading>

        {/* Payment Cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {packages.map((pkg, index) => (
            <PackageCard key={pkg.id} pkg={pkg} index={index} />
          ))}
        </div>

        {/* Trust signal */}
        <ScrollReveal variant="fadeUp" delay={0.4}>
          <div className="flex items-center justify-center gap-2 mt-10 text-sm text-text-muted">
            <Lock size={14} />
            <span>Sikker betaling med Stripe</span>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}
