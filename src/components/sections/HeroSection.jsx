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
  const scrollIndicatorOpacity = interpolate(progress, [0, 0.12], [1, 0])

  // Floating orbs parallax
  const orb1Y = interpolate(progress, [0, 1], [0, -80])
  const orb2Y = interpolate(progress, [0, 1], [0, -50])
  const orb3Y = interpolate(progress, [0, 1], [0, -120])

  const badges = ['72t levering', 'Fast pris', 'Ingen binding']

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-noise"
    >
      {/* Subtle dot grid background */}
      <div className="absolute inset-0 bg-grid opacity-50" />

      {/* Radial glow from top */}
      <div className="absolute inset-0 bg-radial-glow" />

      {/* Animated gradient orbs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.25, scale: 1 }}
        transition={{ duration: 2, delay: 0.5, ease: easeOutExpo }}
        className="absolute top-[10%] right-[10%] w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full pointer-events-none blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.2), transparent 70%)',
          transform: `translateY(${orb1Y}px) translateZ(0)`
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 2, delay: 0.7, ease: easeOutExpo }}
        className="absolute bottom-[15%] left-[5%] w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full pointer-events-none blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.2), transparent 70%)',
          transform: `translateY(${orb2Y}px) translateZ(0)`
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 2, delay: 0.9, ease: easeOutExpo }}
        className="absolute top-[40%] left-[25%] w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full pointer-events-none blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.1), transparent 70%)',
          transform: `translateY(${orb3Y}px) translateZ(0)`
        }}
      />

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

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2, ease: easeOutExpo }}
            className="mt-10 md:mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            {badges.map((badge, i) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 1.2 + i * 0.08, ease: easeOutExpo }}
                className="px-3.5 py-1.5 rounded-full border border-border-light bg-white/80 text-xs font-medium text-text-muted tracking-wide"
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator - minimal animated line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.5, ease: easeOutExpo }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ opacity: scrollIndicatorOpacity }}
      >
        <a
          href="#du-far"
          className="flex flex-col items-center gap-0 text-text-muted/40 hover:text-primary/60 transition-colors"
          aria-label="Scroll ned"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 rounded-full border border-current flex items-start justify-center pt-1.5"
          >
            <div className="w-0.5 h-1.5 rounded-full bg-current" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  )
}
