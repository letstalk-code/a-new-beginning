'use client'

import Link from 'next/link'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'
import { LOCATIONS, PROGRAM_TAGS } from '@/lib/constants'

interface LocationCardsProps {
  title?: string
  subtitle?: string
  showLinks?: boolean
}

export default function LocationCards({
  title = 'Our Locations',
  subtitle = 'We have sober living homes throughout Tampa Bay to serve you.',
  showLinks = true,
}: LocationCardsProps) {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {LOCATIONS.map((location, index) => (
            <AnimatedSection key={location.slug} delay={index * 0.1} className="h-full">
              <div className="group bg-sand-100 h-full flex flex-col overflow-hidden rounded-xl border border-sand-200/70 hover:shadow-xl motion-safe:hover:-translate-y-1 transition-all duration-300 ease-out">
                {/* Location photo */}
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={location.image}
                    alt={`Sober living home in ${location.name}, Florida`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover motion-safe:group-hover:scale-105 transition-transform duration-300 ease-out"
                  />
                </div>

                {/* Location header */}
                <div className="bg-forest-900 p-6">
                  <h3 className="font-heading text-xl font-semibold text-white">
                    {location.name}
                  </h3>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <ul className="flex flex-wrap gap-2 mb-4" aria-label="Program highlights">
                    {PROGRAM_TAGS.map((tag) => (
                      <li
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-white border border-sand-200 text-[11px] font-semibold uppercase tracking-wide text-terra-700"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <p className="text-olive-700 mb-6 flex-1">{location.description}</p>

                  <ul className="space-y-3 mb-6">
                    {location.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-olive-700">
                        <span className="w-1.5 h-1.5 bg-terra-500 rounded-full mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {showLinks && (
                    <div className="flex gap-3 mt-auto">
                      <Button
                        href={`/locations/${location.slug}`}
                        variant="outline"
                        size="sm"
                        className="flex-1 text-xs whitespace-nowrap"
                        aria-label={`View our ${location.name} home`}
                      >
                        View Home
                      </Button>
                      <Button
                        href="/for-referrers"
                        size="sm"
                        className="flex-1 text-xs whitespace-nowrap"
                        aria-label={`Refer a client to our ${location.name} home`}
                      >
                        Refer Here
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {showLinks && (
          <AnimatedSection className="text-center mt-12" delay={0.3}>
            <Link
              href="/locations"
              className="text-terra-700 hover:text-terra-700/80 font-semibold inline-flex items-center uppercase tracking-wide text-sm"
            >
              View All Locations
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </AnimatedSection>
        )}
      </div>
    </section>
  )
}
