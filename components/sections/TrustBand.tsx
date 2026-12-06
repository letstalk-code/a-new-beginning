import AnimatedSection from '@/components/ui/AnimatedSection'

const TRUST_FACTS = [
  {
    stat: '2015',
    label: 'Serving Tampa Bay since',
    description: 'Over a decade of structured recovery housing as a Florida non-profit.',
  },
  {
    stat: '3',
    label: 'Locations',
    description: 'Homes in Tampa, St. Petersburg, and New Port Richey, with separate men\'s and women\'s houses.',
  },
  {
    stat: '24/7',
    label: 'Support',
    description: 'House managers on-site and an admissions line that answers around the clock.',
  },
  {
    stat: 'Same Day',
    label: 'Placement',
    description: 'Qualified residents can move in the day they call if they arrive by 8:00 PM.',
  },
]

export default function TrustBand({
  title = 'Why Families and Professionals Trust Us',
}: {
  title?: string
}) {
  return (
    <section className="bg-forest-900 text-white/75 py-24 lg:py-28">
      <div className="max-w-[1376px] mx-auto px-5 lg:px-8">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="eyebrow eyebrow-dark">By the numbers</span>
            <h2 className="section-title !text-white !mb-0 max-w-[640px]">{title}</h2>
          </div>
          <p className="max-w-[380px] leading-relaxed">
            A Florida non-profit offering structured recovery housing across Tampa Bay.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 lg:mt-16">
          {TRUST_FACTS.map((fact, index) => (
            <AnimatedSection key={fact.label} delay={index * 0.1} className="h-full">
              <div className="h-full bg-forest-800 hover:bg-forest-600 transition-colors border border-white/[0.07] rounded-card p-7 min-h-[240px] lg:min-h-[280px] flex flex-col">
                <p className="font-heading font-light text-[44px] lg:text-[54px] leading-none tracking-[-0.055em] text-white whitespace-nowrap">
                  {fact.stat}
                </p>
                <p className="mt-3 font-semibold text-terra-400 text-sm tracking-[0.04em] uppercase">{fact.label}</p>
                <p className="mt-auto pt-6 text-[14.5px] leading-relaxed">{fact.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
