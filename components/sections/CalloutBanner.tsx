'use client'

import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'

interface CalloutBannerProps {
  title: string
  description?: string
  ctaText: string
  ctaHref: string
  secondaryCtaText?: string
  secondaryCtaHref?: string
}

export default function CalloutBanner({
  title,
  description,
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
}: CalloutBannerProps) {
  return (
    <section className="relative isolate overflow-hidden py-20 lg:py-28 bg-[linear-gradient(120deg,#C9D4BD_0%,#E7DCC9_45%,#D8A681_78%,#B9774B_100%)]">
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_15%_20%,rgba(255,255,255,0.5),transparent_60%),radial-gradient(ellipse_50%_60%_at_90%_90%,rgba(138,95,61,0.45),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="max-w-[1376px] mx-auto px-5 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto bg-terra-700 text-white rounded-card px-7 py-10 lg:px-14 lg:py-14 text-center">
          <p className="inline-flex items-center gap-2 text-sm text-white/90">
            <span className="w-[7px] h-[7px] rounded-full bg-white" aria-hidden="true" />
            Answered 24/7
          </p>
          <h2 className="font-heading font-normal text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.1] tracking-[-0.035em] text-white mt-4">
            {title}
          </h2>
          {description && (
            <p className="text-white/85 text-[17px] leading-relaxed max-w-xl mx-auto mt-4">{description}</p>
          )}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-9">
            <Button href={ctaHref} variant="light" size="lg">
              {ctaText}
            </Button>
            {secondaryCtaText && secondaryCtaHref && (
              <Button href={secondaryCtaHref} variant="outline-light" size="lg">
                {secondaryCtaText}
              </Button>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
