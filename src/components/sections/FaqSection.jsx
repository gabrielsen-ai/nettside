import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'

const faqs = [
  {
    question: 'Hvor rask levering?',
    answer: 'Vanligvis innen få dager, avhengig av innhold og godkjenning.'
  },
  {
    question: 'Hva må jeg levere av innhold?',
    answer: 'Logo, bilder og en kort beskrivelse. Vi hjelper med struktur og copy.'
  },
  {
    question: 'Kan dere fikse Google/SEO?',
    answer: 'Ja, vi setter opp lokal SEO og struktur som gjør deg synlig.'
  },
  {
    question: 'Er det binding?',
    answer: 'Nei, ingen binding. Du betaler først når du godkjenner utkastet.'
  },
  {
    question: 'Hva hvis jeg vil endre senere?',
    answer: 'Du kan oppdatere og forbedre etter behov, vi har fleksible løsninger.'
  },
  {
    question: 'Hva skiller dere fra Webflow-byråer?',
    answer: 'Fast pris, rask levering og fokus på henvendelser, ikke kun design.'
  }
]

export default function FaqSection() {
  return (
    <section id="faq" className="py-24 md:py-32 lg:py-40 bg-bg relative">
      <Container>
        <SectionHeading
          align="center"
          subtitle="Svar på de vanligste spørsmålene."
        >
          Ofte stilte spørsmål
        </SectionHeading>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((item, index) => (
            <ScrollReveal key={item.question} variant="fadeUp" delay={index * 0.05}>
              <details className="glass rounded-2xl p-6">
                <summary className="cursor-pointer text-text font-semibold">
                  {item.question}
                </summary>
                <p className="mt-3 text-text-muted">{item.answer}</p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
