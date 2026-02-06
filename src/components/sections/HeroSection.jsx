import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Container from '../layout/Container'
import AnimatedText from '../ui/AnimatedText'
import { easeOutExpo, interpolate } from '../../utils/animations'
import useScrollProgress from '../../hooks/useScrollProgress'

export default function HeroSection() {
  const { ref, progress } = useScrollProgress({ smooth: 0.08 })

  const textY = interpolate(progress, [0, 0.5], [0, -40])
  const imageScale = interpolate(progress, [0, 0.5], [1, 1.1])
  const scrollIndicatorOpacity = interpolate(progress, [0, 0.15], [1, 0])
  const overlayOpacity = interpolate(progress, [0, 0.3], [0.55, 0.75])

  // Floating orbs parallax
  const orb1Y = interpolate(progress, [0, 1], [0, -80])
  const orb2Y = interpolate(progress, [0, 1], [0, -50])
  const orb3Y = interpolate(progress, [0, 1], [0, -120])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 parallax-layer"
          style={{
            transform: `scale(${imageScale})`,
            transformOrigin: 'center center'
          }}
        >
          <img
            src="/images/team/begge.jpg"
            alt="Nikolai og Mathias"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, rgba(248, 250, 252, ${overlayOpacity}) 0%, rgba(248, 250, 252, 0.9) 70%, rgba(248, 250, 252, 1) 100%)`
          }}
        />
      </div>

      {/* Animated gradient orbs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 2, delay: 0.5, ease: easeOutExpo }}
        className="absolute top-[15%] right-[10%] w-[400px] h-[400px] rounded-full pointer-events-none parallax-layer blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.3), transparent 70%)',
          transform: `translateY(${orb1Y}px)`
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 2, delay: 0.7, ease: easeOutExpo }}
        className="absolute bottom-[20%] left-[5%] w-[300px] h-[300px] rounded-full pointer-events-none parallax-layer blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3), transparent 70%)',
          transform: `translateY(${orb2Y}px)`
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 2, delay: 0.9, ease: easeOutExpo }}
        className="absolute top-[40%] left-[30%] w-[500px] h-[500px] rounded-full pointer-events-none parallax-layer blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.15), transparent 70%)',
          transform: `translateY(${orb3Y}px)`
        }}
      />

      {/* Main content */}
      <Container className="relative z-10 pt-24 pb-32">
        <div
          className="max-w-3xl mx-auto text-center parallax-layer"
          style={{ transform: `translateY(${textY}px)` }}
        >
          <AnimatedText
            text="Din bedrift fortjener en nettside"
            as="h1"
            className="text-hero font-heading font-bold text-text tracking-tight"
            delay={0.3}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: easeOutExpo }}
            className="mt-6 md:mt-8 text-body-lg text-text-muted max-w-2xl mx-auto"
          >
            Vi hjelper bedrifter i Asker og Bærum med å bli synlige på nett.
            Profesjonelle nettsider fra 500 kr.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: easeOutExpo }}
            className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#priser"
              className="inline-flex items-center px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-colors duration-300 text-lg glow"
            >
              Start i dag
              <span className="ml-2">&rarr;</span>
            </a>
            <a
              href="#hvordan"
              className="inline-flex items-center px-8 py-4 text-text-muted font-medium hover:text-primary transition-colors duration-300"
            >
              Se hvordan det fungerer
            </a>
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5, ease: easeOutExpo }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        style={{ opacity: scrollIndicatorOpacity }}
      >
        <motion.a
          href="#tjenester"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-text-muted hover:text-primary transition-colors"
          aria-label="Scroll ned"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown size={20} strokeWidth={1.5} />
        </motion.a>
      </motion.div>
    </section>
  )
}
