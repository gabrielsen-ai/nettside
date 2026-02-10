import { motion } from 'framer-motion'
import Container from '../layout/Container'
import AnimatedText from '../ui/AnimatedText'
import RotatingText from '../animations/RotatingText'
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
          className="max-w-4xl mx-auto text-center"
          style={{ transform: `translateY(${textY}px) translateZ(0)` }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: easeOutExpo }}
          >
            <h1 className="text-hero font-heading font-extrabold gradient-text">
              Gabrielsen AI
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: easeOutExpo }}
            className="mt-10 md:mt-14 flex justify-center"
          >
            <RotatingText
              texts={[
                'Flere kunder',
                'Synlighet i Google',
                'Rask mobilside',
                'Bedre konvertering',
              ]}
              mainClassName="inline-flex overflow-hidden relative rounded-xl bg-primary px-[0.45em] py-[0.2em] text-white text-3xl md:text-4xl lg:text-5xl font-heading font-semibold"
              rotationInterval={2500}
              splitBy="characters"
              staggerDuration={0.025}
              staggerFrom="first"
              layoutTransition={{ type: 'spring', damping: 30, stiffness: 200 }}
            />
          </motion.div>


        </div>
      </Container>

    </section>
  )
}
