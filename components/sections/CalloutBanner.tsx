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
    <section className="py-16 lg:py-20 bg-terra-700 relative overflow-hidden">
      {/* Botanical line motif */}
      <Branch className="absolute -left-10 -top-6 w-72 lg:w-96 text-white/15" />
      <Branch className="absolute -right-10 -bottom-6 w-72 lg:w-96 text-white/15 rotate-180" />

      <div className="container-custom relative z-10">
        <AnimatedSection className="text-center">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] !leading-[1.12] text-white mb-4">
            {title}
          </h2>
          {description && (
            <p className="text-white/90 text-lg max-w-2xl mx-auto mb-10">
              {description}
            </p>
          )}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href={ctaHref}
              variant="secondary"
              size="lg"
            >
              {ctaText}
            </Button>
            {secondaryCtaText && secondaryCtaHref && (
              <Button
                href={secondaryCtaHref}
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-terra-700"
              >
                {secondaryCtaText}
              </Button>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

function Branch({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none ${className}`}
      viewBox="0 0 320 200"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Stem */}
      <path d="M10 190 C 80 150, 150 110, 310 20" />
      {/* Leaves along the stem */}
      <path d="M60 162 C 50 135, 62 118, 82 112 C 86 132, 78 150, 60 162 Z" />
      <path d="M72 156 C 92 168, 112 166, 124 150 C 106 140, 88 144, 72 156 Z" />
      <path d="M120 130 C 110 102, 122 86, 142 80 C 146 100, 138 118, 120 130 Z" />
      <path d="M134 124 C 154 136, 176 134, 188 118 C 170 108, 150 112, 134 124 Z" />
      <path d="M182 100 C 174 74, 186 58, 206 52 C 210 72, 200 90, 182 100 Z" />
      <path d="M198 92 C 218 104, 240 100, 250 84 C 232 76, 214 80, 198 92 Z" />
      <path d="M244 64 C 240 42, 252 30, 270 26 C 272 44, 262 58, 244 64 Z" />
      <path d="M258 58 C 276 66, 294 62, 302 48 C 286 42, 270 46, 258 58 Z" />
    </svg>
  )
}
