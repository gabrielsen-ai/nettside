import { ShieldCheck } from 'lucide-react'
import Container from '../layout/Container'
import ScrollReveal from '../animations/ScrollReveal'

export default function GuaranteeSection() {
  return (
    <section id="garanti" className="py-20 md:py-24 lg:py-32 bg-surface relative">
      <Container>
        <ScrollReveal variant="blurUp">
          <div className="relative max-w-3xl mx-auto rounded-2xl bg-bg-accent border border-primary/10 p-8 md:p-12 text-center overflow-hidden">
            {/* Subtle radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.06),transparent_70%)]" />

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-5">
                <ShieldCheck size={22} className="text-primary" strokeWidth={1.5} />
              </div>

              <p className="text-xs uppercase tracking-widest text-text-muted/60 font-medium">
                Risiko-fjerner
              </p>

              <h3 className="mt-3 text-2xl md:text-3xl font-heading font-bold text-text tracking-tight">
                Betal først når du godkjenner utkastet.
              </h3>

              <p className="mt-4 text-text-muted max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                Du tar ingen risiko. Se resultatet, gi tilbakemelding, og betal først
                når du er fornøyd.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}
