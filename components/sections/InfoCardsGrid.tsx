'use client'

import { useState } from 'react'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'
import LineIcon from '@/components/ui/LineIcon'

interface InfoCard {
  title: string
  description: string
  image?: string
}

interface InfoCardsGridProps {
  title: string
  subtitle?: string
  cards: InfoCard[]
}

// "What We Offer": numbered accordion, one item open at a time
export default function InfoCardsGrid({ title, subtitle, cards }: InfoCardsGridProps) {
  const [open, setOpen] = useState(0)

  return (
    <section className="bg-sand-100 pt-24 lg:pt-28">
      <div className="max-w-[1376px] mx-auto px-5 lg:px-8">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <span className="eyebrow">Our program</span>
            <h2 className="section-title !mb-0">{title}</h2>
          </div>
          {subtitle && <p className="text-[17px] leading-relaxed max-w-[420px]">{subtitle}</p>}
        </AnimatedSection>
      </div>

      <div className="max-w-[1376px] mx-auto lg:px-8">
        <div className="bg-white rounded-t-card overflow-hidden">
          {cards.map((card, i) => {
            const isOpen = open === i
            return (
              <div
                key={card.title}
                className={`border-t first:border-t-0 transition-colors duration-300 ${
                  isOpen ? 'bg-terra-700 border-transparent' : 'border-ink/10'
                }`}
              >
                <button
                  type="button"
                  id={`offer-btn-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`offer-panel-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="group w-full flex items-center gap-4 lg:gap-5 px-5 lg:px-8 py-5 lg:py-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-terra-400"
                >
                  <span
                    className={`w-[42px] h-[42px] lg:w-[52px] lg:h-[52px] flex-none rounded-full grid place-items-center font-heading font-medium text-[15px] text-ink ${
                      isOpen ? 'bg-white' : 'bg-sand-100'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`flex-1 font-heading text-[22px] lg:text-[32px] leading-[1.1] tracking-[-0.03em] ${
                      isOpen ? 'text-white' : 'text-ink'
                    }`}
                  >
                    {card.title}
                  </span>
                  <span
                    className={`w-[42px] h-[42px] lg:w-[52px] lg:h-[52px] flex-none rounded-full grid place-items-center text-ink transition-transform duration-300 ${
                      isOpen ? 'bg-white' : 'bg-sand-100 motion-safe:group-hover:rotate-90'
                    }`}
                    aria-hidden="true"
                  >
                    <LineIcon name={isOpen ? 'minus' : 'plus'} className="w-5 h-5" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`offer-panel-${i}`}
                    role="region"
                    aria-labelledby={`offer-btn-${i}`}
                    className="px-5 lg:px-8 pb-8 lg:pb-9 grid md:grid-cols-[1.05fr_1fr] gap-6 lg:gap-14"
                  >
                    {card.image && (
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                        <Image
                          src={card.image}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-col pt-1">
                      <p className="text-[17px] text-white leading-relaxed max-w-[480px]">{card.description}</p>
                      <div className="mt-8 md:mt-auto">
                        <Button href="/for-referrers" variant="light">
                          Refer a Client
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
