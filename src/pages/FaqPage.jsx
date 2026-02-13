import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/animations/ScrollReveal'

const faqs = [
  {
    question: 'Hvor rask levering?',
    answer: 'Vanligvis innen få dager, avhengig av innhold og godkjenning. Vi jobber effektivt og holder deg oppdatert underveis.'
  },
  {
    question: 'Hva må jeg levere av innhold?',
    answer: 'Logo, bilder og en kort beskrivelse av bedriften din. Vi hjelper med struktur, tekst og copy – du trenger ikke skrive alt selv.'
  },
  {
    question: 'Kan dere fikse Google/SEO?',
    answer: 'Ja, vi setter opp lokal SEO og riktig struktur slik at du blir synlig i søkeresultatene. Med Premium-pakken får du avansert SEO med innholdsstrategi og linkbygging.'
  },
  {
    question: 'Er det binding?',
    answer: 'Nei, ingen binding. Du betaler først når du godkjenner utkastet. Den månedlige avgiften dekker hosting og domene, og kan avsluttes når som helst.'
  },
  {
    question: 'Hva hvis jeg vil endre senere?',
    answer: 'Du kan oppdatere og forbedre etter behov. Med Vekst- og Premium-pakken er løpende endringer og forbedringer inkludert.'
  },
  {
    question: 'Hva skiller dere fra Webflow-byråer?',
    answer: 'Fast pris, rask levering og fokus på henvendelser – ikke kun design. Vi bygger nettsider som er ment å generere salg og henvendelser for din bedrift.'
  },
  {
    question: 'Hva er inkludert i den månedlige prisen?',
    answer: 'Hosting, domene og teknisk drift. Med Vekst-pakken får du også vedlikehold og løpende forbedringer. Premium inkluderer i tillegg innholdsproduksjon, annonser og rapportering.'
  },
  {
    question: 'Kan jeg bytte pakke underveis?',
    answer: 'Ja, du kan oppgradere pakken din når som helst. Vi hjelper deg med overgangen slik at alt går smidig.'
  },
  {
    question: 'Trenger jeg eget domene fra før?',
    answer: 'Nei, domene er inkludert. Har du allerede et domene, kan vi koble det til den nye nettsiden uten ekstra kostnad.'
  },
  {
    question: 'Hvor lang tid tar det å bygge en nettside?',
    answer: 'En enkel Basis-nettside er vanligvis klar innen 3-5 virkedager. Mer avanserte løsninger med Vekst eller Premium kan ta 1-2 uker, avhengig av omfang.'
  },
  {
    question: 'Hva skjer hvis nettsiden går ned?',
    answer: 'Vi overvåker nettsidene og fikser problemer raskt. Med Vekst og Premium har du prioritert support med svar innen 24 timer.'
  },
  {
    question: 'Kan dere hjelpe med logo og design?',
    answer: 'Vi fokuserer på nettsider, men kan gi råd om enkel visuell profil. For logo anbefaler vi å bruke det du allerede har, eller vi kan koble deg med en designer.'
  },
  {
    question: 'Hvem er Sebastian og Mathias?',
    answer: 'Vi er teamet bak Gabrielsen AI. Vi jobber tett med hver kunde og sørger for personlig oppfølging gjennom hele prosessen.'
  },
  {
    question: 'Fungerer nettsiden på mobil?',
    answer: 'Ja, alle nettsider vi lager er fullt responsive og fungerer perfekt på mobil, nettbrett og desktop.'
  }
]

export default function FaqPage() {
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
          subtitle="Svar på de vanligste spørsmålene om våre tjenester, priser og prosess."
        >
          Ofte stilte spørsmål
        </SectionHeading>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((item, index) => (
            <ScrollReveal key={item.question} variant="fadeUp" delay={index * 0.03}>
              <details className="glass rounded-2xl p-6">
                <summary className="cursor-pointer text-text font-semibold">
                  {item.question}
                </summary>
                <p className="mt-3 text-text-muted">{item.answer}</p>
              </details>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="fadeUp" delay={0.3}>
          <div className="text-center mt-12">
            <p className="text-text-muted mb-4">Fant du ikke svaret du lette etter?</p>
            <Link
              to="/#kontakt"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
            >
              Ta kontakt med oss
            </Link>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}
