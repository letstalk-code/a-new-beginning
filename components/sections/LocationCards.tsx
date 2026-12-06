'use client'

import Link from 'next/link'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'
import LineIcon from '@/components/ui/LineIcon'
import { LOCATIONS, PROGRAM_TAGS } from '@/lib/constants'

const COUNTY: Record<string, string> = {
  tampa: 'Hillsborough County',
  'st-petersburg': 'Pinellas County',
  'new-port-richey': 'Pasco County',
}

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
    <section className="py-24 lg:py-32">
      <div className="max-w-[1376px] mx-auto px-5 lg:px-8">
        <AnimatedSection className="text-center mb-12 lg:mb-16">
          <span className="eyebrow">Our homes</span>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-[18px]">
          {LOCATIONS.map((location, index) => (
            <AnimatedSection key={location.slug} delay={index * 0.1} className="h-full">
              <article className="group bg-white rounded-card p-2.5 h-full flex flex-col">
                {/* Location photo */}
                <div className="relative aspect-[16/11] rounded-xl overflow-hidden">
                  <Image
                    src={location.image}
                    alt={`Sober living home in ${location.name}, Florida`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover motion-safe:group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  <span className="absolute left-3 top-3 bg-white/95 rounded-full pl-2.5 pr-3 py-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                    <LineIcon name="pin" className="w-3.5 h-3.5 text-terra-700" />
                    {COUNTY[location.slug]}
                  </span>
                </div>

                <div className="px-4 lg:px-[18px] pt-6 pb-4 flex-1 flex flex-col">
                  <h3 className="text-[28px] font-normal leading-tight">{location.name}</h3>
                  <ul className="flex flex-wrap gap-1.5 mt-3.5" aria-label="Program highlights">
                    {PROGRAM_TAGS.map((tag, i) => (
                      <li
                        key={tag}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                          i === 0 ? 'bg-[#F3E7DC] text-terra-800' : 'bg-sage-100 text-forest-600'
                        }`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <p className="text-[15px] leading-relaxed mt-4">{location.description}</p>

                  <ul className="text-[14.5px] mt-2 mb-6">
                    {location.features.map((feature) => (
                      <li key={feature} className="tick mt-3">
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <p className="flex items-start gap-2.5 text-sm py-3.5 border-t border-ink/10 mt-auto">
                    <LineIcon name="pin" className="w-4 h-4 flex-none mt-0.5 text-terra-700" />
                    {location.address}
                  </p>

                  {showLinks && (
                    <div className="grid grid-cols-2 gap-2 mt-1.5">
                      <Button
                        href={`/locations/${location.slug}`}
                        variant="outline"
                        size="sm"
                        className="px-3"
                        aria-label={`View our ${location.name} home`}
                      >
                        View Home
                      </Button>
                      <Button
                        href="/for-referrers"
                        size="sm"
                        className="px-3"
                        aria-label={`Refer a client to our ${location.name} home`}
                      >
                        Refer Here
                      </Button>
                    </div>
                  )}
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        {showLinks && (
          <AnimatedSection className="text-center mt-12" delay={0.3}>
            <Link
              href="/locations"
              className="text-terra-700 hover:text-terra-800 font-semibold inline-flex items-center gap-2 text-[15px]"
            >
              View All Locations
              <LineIcon name="arrow" className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        )}
      </div>
    </section>
  )
}
