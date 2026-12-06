import { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import ProcessSteps from '@/components/sections/ProcessSteps'
import InfoCardsGrid from '@/components/sections/InfoCardsGrid'
import TrustBand from '@/components/sections/TrustBand'
import LocationCards from '@/components/sections/LocationCards'
import FAQAccordion from '@/components/sections/FAQAccordion'
import CalloutBanner from '@/components/sections/CalloutBanner'
import WhoWeHelpTabs from '@/components/sections/WhoWeHelpTabs'
import AboutStatement from '@/components/sections/AboutStatement'
import WhyTrust from '@/components/sections/WhyTrust'
import BenefitsMarquee from '@/components/sections/BenefitsMarquee'
import { WHAT_WE_OFFER, FAQS } from '@/lib/constants'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <HeroSection />

      <AboutStatement />

      <InfoCardsGrid
        title="What We Offer"
        subtitle="Our sober living homes provide everything residents need to build a strong foundation in recovery."
        cards={WHAT_WE_OFFER}
      />

      <LocationCards
        title="Our Locations"
        subtitle="Safe, structured sober living homes throughout Tampa Bay."
      />

      <ProcessSteps />

      <WhyTrust />

      <WhoWeHelpTabs />

      <TrustBand title="Tampa Bay recovery housing, by the numbers" />

      <FAQAccordion />

      <CalloutBanner
        title="Ready to Make a Referral?"
        description="Our team responds within 1 hour during business hours. Same-day placement available."
        ctaText="Refer a Client Now"
        ctaHref="/for-referrers"
        secondaryCtaText="Call Us"
        secondaryCtaHref="tel:+17272027307"
      />

      <BenefitsMarquee />
    </>
  )
}
