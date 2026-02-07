import { motion } from 'framer-motion'
import { easeOutExpo } from '../../utils/animations'

export default function AnimatedText({
  text,
  className = '',
  as = 'h1',
  delay = 0
}) {
  const words = text.split(' ')
  const Tag = as

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: delay,
        staggerChildren: 0.04
      }
    }
  }

  const child = {
    hidden: {
      opacity: 0,
      y: 16,
      filter: 'blur(6px)'
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.5,
        ease: easeOutExpo
      }
    }
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      aria-label={text}
    >
      <Tag className={className}>
        {words.map((word, index) => (
          <motion.span
            key={index}
            variants={child}
            className="inline-block mr-[0.25em]"
          >
            {word}
          </motion.span>
        ))}
      </Tag>
    </motion.div>
  )
}
