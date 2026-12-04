import Image from 'next/image'
import Button from '@/components/ui/Button'
import TrustChip from '@/components/ui/TrustChip'
import { HERO_CONTENT, PHONE_LINK, PHONE_NUMBER } from '@/lib/constants'

export default function HeroSection() {
  return (
    <section className="bg-sand-100 pt-24 lg:pt-32 pb-12 lg:pb-20">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Copy */}
          <div className="animate-fade-up text-center lg:text-left">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-forest-900 leading-tight mb-5">
              {HERO_CONTENT.headline}
            </h1>

            <p className="text-lg sm:text-xl text-olive-700 mb-7 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {HERO_CONTENT.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-5">
              <Button href={PHONE_LINK} size="lg" className="min-w-[200px] w-full sm:w-auto">
                {HERO_CONTENT.ctaSecondary}
              </Button>
              <Button href="/for-referrers" variant="outline" size="lg" className="min-w-[200px] w-full sm:w-auto">
                {HERO_CONTENT.ctaPrimary}
              </Button>
            </div>

            <a
              href={PHONE_LINK}
              className="inline-block text-forest-900 hover:text-terra-700 text-lg font-semibold tracking-wide mb-6"
            >
              {PHONE_NUMBER} &mdash; answered 24/7
            </a>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3">
              {HERO_CONTENT.trustChips.map((chip) => (
                <TrustChip key={chip}>{chip}</TrustChip>
              ))}
            </div>
          </div>

          {/* Photo */}
          <div className="relative hidden sm:block aspect-[4/3] lg:aspect-[4/5] w-full max-w-xl mx-auto lg:max-w-none">
            {/* Offset frame */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 lg:translate-x-4 lg:translate-y-4 rounded-xl border border-terra-500/40" aria-hidden="true" />
            <div className="relative h-full w-full overflow-hidden rounded-xl shadow-xl">
              <Image
                src="/hero-home.jpg"
                alt="Front porch of a sober living home in a quiet Tampa Bay neighborhood"
                fill
                sizes="(max-width: 1024px) 576px, 50vw"
                className="object-cover"
                priority
                quality={85}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
