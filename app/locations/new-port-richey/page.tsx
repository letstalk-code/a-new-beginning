import { Metadata } from 'next'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Card, { CardTitle } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import ContactPanel from '@/components/sections/ContactPanel'
import CalloutBanner from '@/components/sections/CalloutBanner'
import { LOCATIONS } from '@/lib/constants'
import { localBusinessSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Sober Living in New Port Richey, FL',
  description: 'Affordable sober living in New Port Richey, FL. Quiet residential neighborhood perfect for focused recovery. Same-day placement available.',
  alternates: { canonical: '/locations/new-port-richey' },
}

const location = LOCATIONS.find((l) => l.slug === 'new-port-richey')!

const NPR_DETAILS = {
  highlights: [
    'Quiet, family-friendly neighborhood',
    'Most affordable location',
    'Large home with spacious common areas',
    'Strong local recovery meetings',
    'Away from triggers of city life',
  ],
  nearbyResources: [
    { name: 'Medical Center of Trinity', distance: '10 min' },
    { name: 'BayCare Recovery', distance: '15 min' },
    { name: 'NPR Alano Club', distance: '8 min' },
    { name: 'Workforce Center', distance: '12 min' },
  ],
}

export default function NewPortRicheyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema('new-port-richey')) }}
      />

      {/* Hero */}
      <section className="page-hero bg-gradient-to-b from-sand-100 to-cream">
        <div className="container-custom">
          <AnimatedSection className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1 bg-terra-500/10 text-terra-700 rounded-full text-sm font-medium mb-4">
              New Port Richey Location
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-normal tracking-[-0.035em] text-ink mb-6">
              Sober Living in New Port Richey
            </h1>
            <p className="text-lg text-olive-700 mb-8">
              {location.description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/for-referrers" size="lg">
                Refer to NPR
              </Button>
              <Button href="tel:+17272027307" variant="outline" size="lg">
                Call for Availability
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Home photo */}
      <section className="pb-4 bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="relative h-64 sm:h-80 lg:h-[420px] rounded-xl overflow-hidden shadow-sm max-w-5xl mx-auto">
              <Image
                src="/home-new-port-richey.jpg"
                alt="Sober living home in New Port Richey, Florida"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Location Details */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <h2 className="font-heading text-3xl font-normal tracking-[-0.035em] text-ink mb-6">
                Why Choose New Port Richey?
              </h2>
              <p className="text-olive-700 mb-6">
                Our New Port Richey location is perfect for those who prefer a quieter,
                more affordable setting. Away from the hustle of the city, this home
                provides a peaceful environment where residents can focus entirely
                on their recovery without distractions.
              </p>
              <ul className="space-y-3">
                {NPR_DETAILS.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start">
                    <svg
                      className="w-5 h-5 mr-3 text-terra-500 flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-olive-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <Card className="h-full">
                <h3 className="font-heading text-xl font-medium text-ink mb-6">
                  Nearby Resources
                </h3>
                <div className="space-y-4">
                  {NPR_DETAILS.nearbyResources.map((resource) => (
                    <div
                      key={resource.name}
                      className="flex items-center justify-between py-3 border-b border-sand-100 last:border-0"
                    >
                      <span className="text-forest-900">{resource.name}</span>
                      <span className="text-sm text-olive-700 bg-sand-100 px-3 py-1 rounded-full">
                        {resource.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24 bg-sand-100">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading text-3xl font-normal tracking-[-0.035em] text-ink mb-4">
              Home Features
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {location.features.map((feature, index) => (
              <AnimatedSection key={feature} delay={index * 0.05}>
                <Card hover className="text-center">
                  <CardTitle>{feature}</CardTitle>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Local SEO content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-custom">
          <AnimatedSection className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl font-normal tracking-[-0.035em] text-ink mb-6">
              Sober Living in New Port Richey, Florida
            </h2>
            <div className="space-y-4 text-olive-700 leading-relaxed">
              <p>
                Our New Port Richey home offers structured sober living in Pasco
                County for men and women who do best with fewer distractions. The
                quiet residential setting suits early recovery: large common areas
                for community, a structured daily routine, and recovery meetings
                nearby. Residents attend a meeting every day, keep a 10:00 PM
                weekday curfew, and complete random drug testing twice a week,
                included in rent along with utilities.
              </p>
              <p>
                We&apos;ve operated as a private-pay Florida non-profit since 2015.
                There&apos;s no move-in fee, payment can be weekly or monthly, and we
                accept residents on MAT (Suboxone or Naltrexone). Men and women live
                in separate homes. Same-day placement is available when you can
                arrive by 8:00 PM, and we can pick up from detox, the airport, or
                jail if getting here is the hard part.
              </p>
              <p>
                Treatment centers and case managers in Pasco County and across Tampa
                Bay refer clients here for step-down housing. Call{' '}
                <a href="tel:+17272027307" className="text-terra-700 font-semibold hover:underline">
                  (727) 202-7307
                </a>{' '}
                to check bed availability in New Port Richey today.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CalloutBanner
        title="Affordable Recovery Housing"
        description="Quality sober living at our most affordable rates. Beds available now."
        ctaText="Submit Referral"
        ctaHref="/for-referrers"
        secondaryCtaText="Call Now"
        secondaryCtaHref="tel:+17272027307"
      />

      <ContactPanel />
    </>
  )
}
