import { Link } from 'react-router-dom'
import { ArrowLeft, Package, Code2, Rocket, Globe, Clock, Target, Calendar } from 'lucide-react'
import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/animations/ScrollReveal'

const steg = [
  {
    nummer: '1',
    tittel: 'Velg pakke',
    beskrivelse: 'Se over pakkene våre og velg den som passer best for din bedrift. Usikker? Vi hjelper deg med å finne riktig løsning.',
    icon: Package,
    color: '#2563EB'
  },
  {
    nummer: '2',
    tittel: 'Vi bygger nettsiden',
    beskrivelse: 'Vi designer og utvikler nettsiden basert på dine behov. Du får se utkast underveis og kan gi tilbakemeldinger før vi går videre.',
    icon: Code2,
    color: '#7C3AED'
  },
  {
    nummer: '3',
    tittel: 'Lansering',
    beskrivelse: 'Når du er fornøyd, publiserer vi nettsiden. Alt av domene og hosting er inkludert – du er klar til å ta imot kunder.',
    icon: Rocket,
    color: '#10B981'
  }
]

const infoKort = [
  {
    icon: Globe,
    tittel: 'Domene og hosting inkludert',
    beskrivelse: 'Du trenger ikke kjøpe domene eller hosting separat. Alt er inkludert i den månedlige prisen.'
  },
  {
    icon: Clock,
    tittel: 'Svar innen 24 timer',
    beskrivelse: 'Sebastian og Mathias svarer på henvendelser innen 24 timer. Du får alltid rask og personlig oppfølging.'
  },
  {
    icon: Target,
    tittel: 'Formålet er flere salg',
    beskrivelse: 'Alt vi gjør handler om å gjøre deg mer synlig og konvertere besøkende til kunder. Nettsiden er et salgsverktøy.'
  },
  {
    icon: Calendar,
    tittel: 'Praktiske eksempler',
    beskrivelse: 'Tenk frisørtime-booking, bordreservasjon for restauranter, eller enkle kontaktskjema for håndverkere. Vi tilpasser til din bransje.'
  }
]

export default function ProsessPage() {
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
          subtitle="Fra første kontakt til ferdig nettside – enkelt og oversiktlig."
        >
          Slik fungerer det
        </SectionHeading>

        {/* Steg-for-steg */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="space-y-8">
            {steg.map((s, idx) => (
              <ScrollReveal key={s.nummer} variant="fadeUp" delay={idx * 0.1}>
                <div className="glass rounded-2xl p-8 flex gap-6 items-start">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: s.color }}
                  >
                    <s.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">
                      Steg {s.nummer}
                    </p>
                    <h3 className="text-xl font-heading font-bold text-text mb-2">{s.tittel}</h3>
                    <p className="text-text-muted">{s.beskrivelse}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Info-seksjon */}
        <SectionHeading
          align="center"
          subtitle="Alt du trenger å vite om hvordan vi jobber."
        >
          Godt å vite
        </SectionHeading>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {infoKort.map((kort, idx) => (
            <ScrollReveal key={kort.tittel} variant="fadeUp" delay={idx * 0.08}>
              <div className="glass rounded-2xl p-6 h-full">
                <kort.icon size={28} className="text-primary mb-4" />
                <h4 className="font-semibold text-text mb-2">{kort.tittel}</h4>
                <p className="text-text-muted text-sm">{kort.beskrivelse}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="fadeUp" delay={0.3}>
          <div className="text-center mt-12">
            <Link
              to="/#kontakt"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
            >
              Klar for å starte? Ta kontakt
            </Link>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}
