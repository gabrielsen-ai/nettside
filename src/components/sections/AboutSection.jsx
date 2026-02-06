import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../animations/ScrollReveal'

const team = [
  {
    name: 'Nikolai Gabrielsen',
    role: 'Medgründer',
    image: '/images/team/nikolai.jpeg',
    direction: 'slideRight'
  },
  {
    name: 'Mathias Ødegaard',
    role: 'Medgründer',
    image: '/images/team/mathias.jpeg',
    direction: 'slideLeft'
  }
]

export default function AboutSection() {
  return (
    <section id="om" className="py-24 md:py-32 lg:py-40 bg-bg relative overflow-hidden">
      <Container>
        <SectionHeading
          align="center"
          subtitle="To unge gründere fra Asker og Bærum med en lidenskap for teknologi og fotball."
        >
          Hvem er vi?
        </SectionHeading>

        <div className="max-w-3xl mx-auto mt-8">
          <ScrollReveal variant="fadeUp">
            <p className="text-body-lg text-text-muted text-center mb-16">
              Vi er Nikolai og Mathias – begge 20 år, fra Asker og Bærum. Vi
              oppdaget at mange lokale bedrifter med gode anmeldelser mangler en
              nettside. Det ønsker vi å fikse. Med moderne teknologi og et øye for
              design lager vi nettsider som hjelper bedrifter å vokse.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
            {team.map((member) => (
              <ScrollReveal key={member.name} variant={member.direction} delay={0.1}>
                <div className="glass rounded-2xl overflow-hidden group hover:glow transition-shadow duration-300">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-lg font-heading font-semibold text-text">
                      {member.name}
                    </h3>
                    <p className="text-text-muted text-sm mt-1">{member.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
