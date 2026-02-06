import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import useScrollDirection from '../../hooks/useScrollDirection'
import { easeOutExpo } from '../../utils/animations'

const navLinks = [
  { href: '#tjenester', label: 'Tjenester' },
  { href: '#hvordan', label: 'Hvordan det fungerer' },
  { href: '#om', label: 'Om oss' },
  { href: '#priser', label: 'Priser' }
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { scrollDirection, scrollY } = useScrollDirection()
  const isScrolled = scrollY > 50

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{
          y: scrollDirection === 'down' && scrollY > 300 ? -100 : 0
        }}
        transition={{ duration: 0.3, ease: easeOutExpo }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass shadow-sm' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto px-6 md:px-8 lg:px-12 max-w-[1600px]">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <a
              href="#"
              className="hover:opacity-80 transition-opacity"
            >
              <span className="text-xl md:text-2xl font-heading font-bold gradient-text">
                Gabrielsen AI
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8 lg:gap-10">
              <ul className="flex items-center gap-8 lg:gap-10">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm font-medium text-text/70 hover:text-primary transition-colors tracking-wide relative group"
                    >
                      {link.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#priser"
                className="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors"
              >
                Kom i gang
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 -mr-2 text-text"
              aria-label={isOpen ? 'Lukk meny' : 'Åpne meny'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-text/20 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: easeOutExpo }}
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-surface z-50 md:hidden shadow-xl"
            >
              <div className="flex flex-col h-full pt-24 pb-8 px-6">
                <nav className="flex-1">
                  <ul className="space-y-6">
                    {navLinks.map((link, index) => (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.05, duration: 0.4, ease: easeOutExpo }}
                      >
                        <a
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="text-2xl font-heading font-semibold text-text hover:text-primary transition-colors"
                        >
                          {link.label}
                        </a>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35, duration: 0.4, ease: easeOutExpo }}
                    className="mt-8"
                  >
                    <a
                      href="#priser"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors"
                    >
                      Kom i gang
                    </a>
                  </motion.div>
                </nav>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="pt-8 border-t border-border"
                >
                  <p className="text-sm text-text-muted mb-2">Kontakt</p>
                  <a
                    href="mailto:kontakt@gabrielsenai.no"
                    className="text-text hover:text-primary transition-colors"
                  >
                    kontakt@gabrielsenai.no
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
