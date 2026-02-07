import Container from './Container'
import ScrollReveal from '../animations/ScrollReveal'

const footerLinks = [
  { href: '#du-far', label: 'Du får' },
  { href: '#hvordan', label: 'Slik fungerer det' },
  { href: '#priser', label: 'Priser' },
  { href: '#kontakt', label: 'Kontakt' },
  { href: '#om', label: 'Om oss' }
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-bg-dark text-white py-12 md:py-16 lg:py-20">
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <a href="#" className="inline-block mb-4">
                <span className="text-xl font-heading font-bold gradient-text">
                  Gabrielsen AI
                </span>
              </a>
              <p className="text-white/50 max-w-sm text-sm leading-relaxed">
                Profesjonelle nettsider for lokale bedrifter i Asker og Bærum.
                Rask levering og tydelig verdi.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-white/30 mb-4 font-medium">
                Navigasjon
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-white/50 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-white/30 mb-4 font-medium">
                Kontakt
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="mailto:gabrielsenai.asker@gmail.com"
                    className="text-white/50 hover:text-white transition-colors"
                  >
                    gabrielsenai.asker@gmail.com
                  </a>
                </li>
                <li className="text-white/50">+47 901 75 220</li>
                <li className="text-white/50">
                  Basert i Asker og Bærum
                </li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/[0.06]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/30">
            <p>&copy; {currentYear} Gabrielsen AI. Alle rettigheter reservert.</p>
            <p>Laget for å gi deg flere henvendelser</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
