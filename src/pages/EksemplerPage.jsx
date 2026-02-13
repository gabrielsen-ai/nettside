import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/animations/ScrollReveal'

export default function EksemplerPage() {
  return (
    <section className="py-24 md:py-32 lg:py-40 relative">
      <Container>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-text-muted hover:text-text transition-colors mb-8"
        >
          <ArrowLeft size={18} />
          Tilbake til forsiden
        </Link>

        <SectionHeading
          align="center"
          subtitle="Vi jobber med å samle eksempler fra våre prosjekter."
        >
          Eksempler
        </SectionHeading>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[1, 2, 3].map((i) => (
            <ScrollReveal key={i} variant="fadeUp" delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 h-64 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="h-4 w-3/4 rounded bg-white/5 animate-pulse" />
                  <div className="h-3 w-full rounded bg-white/5 animate-pulse" />
                  <div className="h-3 w-5/6 rounded bg-white/5 animate-pulse" />
                </div>
                <div className="h-20 rounded-xl bg-white/5 animate-pulse" />
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="fadeUp" delay={0.4}>
          <div className="text-center mt-12">
            <p className="text-text-muted mb-2 text-lg font-semibold">Eksempler kommer snart</p>
            <p className="text-text-muted mb-6 text-sm">
              Vi jobber med å samle og presentere eksempler fra våre prosjekter. I mellomtiden kan du ta kontakt for å høre mer om hva vi kan gjøre for deg.
            </p>
            <Link
              to="/#kontakt"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
            >
              Ta kontakt
            </Link>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}
