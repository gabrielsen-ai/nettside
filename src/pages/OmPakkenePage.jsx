import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/animations/ScrollReveal'

const pakkeDetaljer = [
  {
    name: 'Basis',
    price: '5 000 kr',
    monthly: '500 kr/mnd',
    badge: 'Bli synlig',
    color: '#2563EB',
    features: [
      {
        title: 'Statisk nettside',
        desc: 'En ferdig nettside med informasjon om bedriften din, tjenester og kontaktinfo. Klar til bruk rett etter lansering.'
      },
      {
        title: 'Oppsett og lansering',
        desc: 'Vi tar oss av alt teknisk – domene, hosting og oppsett. Du trenger ikke å gjøre noe selv.'
      },
      {
        title: 'Grunnleggende innhold',
        desc: 'Vi hjelper deg med tekst og struktur slik at nettsiden kommuniserer tydelig hva du tilbyr.'
      },
      {
        title: 'Kontaktskjema',
        desc: 'Besøkende kan enkelt sende deg en henvendelse direkte fra nettsiden. Du får varsling på e-post.'
      },
      {
        title: 'Grunnleggende synlighet (SEO)',
        desc: 'Vi setter opp nettsiden slik at den dukker opp i Google når folk søker etter tjenestene dine lokalt.'
      }
    ]
  },
  {
    name: 'Vekst',
    price: '8 000 kr',
    monthly: '700 kr/mnd',
    badge: 'Mest populær',
    color: '#7C3AED',
    includes: 'Alt i Basis, pluss:',
    features: [
      {
        title: 'Vedlikehold',
        desc: 'Vi holder nettsiden oppdatert, sikker og rask – du slipper å tenke på tekniske ting.'
      },
      {
        title: 'Løpende forbedringer (CRO)',
        desc: 'Vi analyserer hva som fungerer og gjør justeringer slik at flere besøkende tar kontakt.'
      },
      {
        title: 'Hjelp til å få salg',
        desc: 'Vi optimaliserer innhold og brukerflyt for å gjøre det lettere for kunder å handle eller ta kontakt.'
      },
      {
        title: 'Oppfølging',
        desc: 'Månedlig gjennomgang av nettsiden med forslag til forbedringer basert på reelle data.'
      },
      {
        title: 'Prioritert hjelp',
        desc: 'Du får rask respons når du trenger endringer eller har spørsmål. Vi svarer innen 24 timer.'
      }
    ]
  },
  {
    name: 'Premium',
    price: '15 000 kr',
    monthly: '1 000 kr/mnd',
    badge: 'Best valg',
    color: '#10B981',
    includes: 'Alt i Vekst, pluss:',
    features: [
      {
        title: 'Innholdsgenerering (AI)',
        desc: 'Vi bruker AI til å lage nytt innhold som blogginnlegg og tekster som trekker flere besøkende til nettsiden din.'
      },
      {
        title: 'Månedlig innsikt',
        desc: 'Du får en enkel rapport som viser trafikk, henvendelser og konkrete forslag til forbedringer.'
      },
      {
        title: 'Google Ads',
        desc: 'Vi setter opp og administrerer Google-annonser slik at du når flere potensielle kunder raskt.'
      },
      {
        title: 'AI-integrasjoner',
        desc: 'Chatbot, automatiserte svar eller andre AI-verktøy som sparer deg for tid og gir bedre kundeopplevelse.'
      },
      {
        title: 'Mer synlighet (avansert SEO)',
        desc: 'Avansert søkemotoroptimalisering med innholdsstrategier, linkbygging og teknisk SEO for bedre plasseringer.'
      },
      {
        title: 'Flere salg',
        desc: 'Kombinasjonen av annonser, SEO og optimalisert nettside gir deg en komplett løsning for å vokse.'
      }
    ]
  }
]

export default function OmPakkenePage() {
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
          subtitle="En detaljert oversikt over hva som er inkludert i hver pakke – slik at du kan forklare verdien til kundene."
        >
          Om pakkene
        </SectionHeading>

        <div className="space-y-12 max-w-4xl mx-auto">
          {pakkeDetaljer.map((pakke, pIdx) => (
            <ScrollReveal key={pakke.name} variant="fadeUp" delay={pIdx * 0.1}>
              <div className="glass rounded-2xl p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-text">
                    {pakke.name}
                  </h3>
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full text-white"
                    style={{ backgroundColor: pakke.color }}
                  >
                    {pakke.badge}
                  </span>
                  <span className="ml-auto text-text-muted text-sm">
                    {pakke.price} + {pakke.monthly}
                  </span>
                </div>

                {pakke.includes && (
                  <p className="text-text-muted text-sm mb-4 italic">{pakke.includes}</p>
                )}

                <div className="space-y-4">
                  {pakke.features.map((f) => (
                    <div key={f.title} className="border-l-2 border-white/10 pl-4">
                      <h4 className="font-semibold text-text">{f.title}</h4>
                      <p className="text-text-muted text-sm mt-1">{f.desc}</p>
                    </div>
                  ))}
                </div>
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
              Ta kontakt for å komme i gang
            </Link>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}
