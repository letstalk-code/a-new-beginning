'use client'

import AnimatedSection from '@/components/ui/AnimatedSection'
import LineIcon from '@/components/ui/LineIcon'

interface InfoCard {
  title: string
  description: string
  icon?: string
}

interface InfoCardsGridProps {
  title: string
  subtitle?: string
  cards: InfoCard[]
  columns?: 2 | 3 | 4
  background?: 'white' | 'sand'
}

export default function InfoCardsGrid({
  title,
  subtitle,
  cards,
  columns = 4,
  background = 'sand',
}: InfoCardsGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2 max-w-5xl mx-auto',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  }

  const bgColor = background === 'sand' ? 'bg-sand-100' : 'bg-white'

  return (
    <section className={`section-padding ${bgColor}`}>
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </AnimatedSection>

        <div className={`grid ${gridCols[columns]} gap-8`}>
          {cards.map((card, index) => (
            <AnimatedSection key={card.title} delay={index * 0.08} className="h-full">
              <div className="group h-full flex flex-col bg-white p-8 rounded-xl border border-sand-200/70 hover:border-terra-500/40 hover:shadow-lg motion-safe:hover:-translate-y-1 transition-all duration-300 ease-out">
                {card.icon ? (
                  <div className="w-12 h-12 mb-6 rounded-lg bg-terra-500/10 text-terra-700 flex items-center justify-center">
                    <LineIcon name={card.icon} />
                  </div>
                ) : (
                  /* Accent line */
                  <div className="w-12 h-1 bg-terra-500 mb-6 group-hover:w-16 transition-all duration-300" />
                )}

                <h3 className="font-heading text-lg font-semibold text-forest-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-olive-700 leading-relaxed text-sm">
                  {card.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
