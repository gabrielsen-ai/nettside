import Container from './Container'
import ScrollReveal from '../animations/ScrollReveal'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-bg-dark text-white py-8 md:py-10">
      <Container>
        <ScrollReveal>
          <div className="flex flex-col items-center text-center gap-4">
            {/* Brand */}
            <a href="#" className="inline-block">
              <span className="text-lg font-heading font-bold gradient-text">
                Gabrielsen AI
              </span>
            </a>

            {/* Contact */}
            <ul className="space-y-1.5 text-xs md:text-sm">
              <li>
                <a
                  href="mailto:gabrielsenai.asker@gmail.com"
                  className="text-white/50 hover:text-white transition-colors"
                >
                  gabrielsenai.asker@gmail.com
                </a>
              </li>
              <li className="text-white/50">+47 476 57 744</li>
            </ul>

            {/* Copyright */}
            <p className="text-xs text-white/30 mt-2">
              &copy; {currentYear} Gabrielsen AI.
            </p>
          </div>
        </ScrollReveal>
      </Container>
    </footer>
  )
}
