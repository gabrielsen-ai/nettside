import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Container from '../layout/Container'
import AnimatedText from '../ui/AnimatedText'
import Button from '../ui/Button'
import { easeOutExpo, interpolate } from '../../utils/animations'
import useScrollProgress from '../../hooks/useScrollProgress'

export default function HeroSection() {
  const { ref, progress } = useScrollProgress({ smooth: 0.08 })

  const textY = interpolate(progress, [0, 0.5], [0, -30])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center"
    >
      {/* Main content */}
      <Container className="relative z-10 pt-28 pb-20 md:pt-32 md:pb-24">
        <div
          className="max-w-3xl mx-auto text-center"
          style={{ transform: `translateY(${textY}px) translateZ(0)` }}
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
            className="mb-6 md:mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/[0.06] text-primary text-xs font-semibold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Nettsider for lokale bedrifter
            </span>
          </motion.div>

          <AnimatedText
            text="Få en nettside som gir deg flere kunder – på 72 timer."
            as="h1"
            className="text-hero font-heading font-bold text-text"
            delay={0.2}
          />

          <motion.p
            initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.7, ease: easeOutExpo }}
            className="mt-6 md:mt-8 text-body-lg text-text-muted max-w-xl mx-auto"
          >
            For lokale bedrifter som vil se seriøse ut, komme opp når folk søker
            etter bransjen deres og få flere kunder – uten å bruke tid på tekniske ting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease: easeOutExpo }}
            className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          >
            <Button href="#kontakt" size="large" glow>
              Få gratis vurdering
              <ArrowRight size={18} />
            </Button>
            <Button href="#hvordan" variant="secondary" size="large">
              Slik fungerer det
            </Button>
          </motion.div>

        </div>
      </Container>

    </section>
  )
}
