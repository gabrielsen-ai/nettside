import Container from './Container'
import ScrollReveal from '../animations/ScrollReveal'

const footerLinks = [
  { href: '#tjenester', label: 'Tjenester' },
  { href: '#hvordan', label: 'Hvordan det fungerer' },
  { href: '#om', label: 'Om oss' },
  { href: '#priser', label: 'Priser' }
]

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-white py-16 md:py-24">
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <a href="#" className="inline-block mb-4">
                <span className="text-2xl font-heading font-bold gradient-text">
                  Gabrielsen AI
                </span>
              </a>
              <p className="text-white/60 max-w-sm text-sm leading-relaxed">
                Profesjonelle nettsider for lokale bedrifter i Asker og Bærum.
                Moderne design, rask levering.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-white/40 mb-4">
                Navigasjon
              </h4>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-white/40 mb-4">
                Kontakt
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="mailto:kontakt@gabrielsenai.no"
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    kontakt@gabrielsenai.no
                  </a>
                </li>
                <li className="text-white/70">
                  Basert i Asker og Bærum
                </li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <p>&copy; 2025 Gabrielsen AI. Alle rettigheter reservert.</p>
            <p>Designet og bygget med moderne teknologi</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
