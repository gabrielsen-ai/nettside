import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import useScrollDirection from '../../hooks/useScrollDirection'
import { easeOutExpo } from '../../utils/animations'

const navLinks = [
  { href: '#du-far', label: 'Du får' },
  { href: '#hvordan', label: 'Slik fungerer det' },
  { href: '#priser', label: 'Priser' },
  { href: '#kontakt', label: 'Kontakt' },
  { href: '#om', label: 'Om oss' }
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-border-light shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto px-5 sm:px-6 md:px-8 lg:px-12 max-w-7xl">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#"
              className="hover:opacity-80 transition-opacity"
            >
              <img
                src="/GAI.png"
                alt="Gabrielsen AI"
                className="h-8 md:h-10 w-auto"
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              <ul className="flex items-center gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="px-3 lg:px-4 py-2 text-sm font-medium text-text/60 hover:text-text transition-colors rounded-lg hover:bg-black/[0.03] relative"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="ml-4 pl-4 border-l border-border-light">
                <a
                  href="#kontakt"
                  className="inline-flex items-center px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  Få vurdering
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl text-text hover:bg-black/[0.03] transition-colors"
              aria-label={isOpen ? 'Lukk meny' : 'Åpne meny'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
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
              className="fixed inset-0 bg-text/10 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: easeOutExpo }}
              className="fixed top-0 right-0 bottom-0 w-[320px] max-w-[85vw] bg-white z-50 md:hidden shadow-2xl"
            >
              <div className="flex flex-col h-full pt-20 pb-8 px-8">
                {/* Close button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-xl text-text-muted hover:text-text hover:bg-black/[0.03] transition-colors"
                  aria-label="Lukk meny"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>

                <nav className="flex-1">
                  <ul className="space-y-1">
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
                          className="block py-3 px-4 text-lg font-heading font-semibold text-text hover:text-primary hover:bg-primary/5 rounded-xl transition-all"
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
                    className="mt-6 px-4"
                  >
                    <a
                      href="#kontakt"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex w-full justify-center px-6 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-colors"
                    >
                      Få vurdering
                    </a>
                  </motion.div>
                </nav>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="pt-6 border-t border-border-light"
                >
                  <p className="text-xs uppercase tracking-widest text-text-muted/60 mb-3">Kontakt</p>
                  <a
                    href="mailto:kontakt@gabrielsenai.no"
                    className="text-sm text-text hover:text-primary transition-colors"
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
