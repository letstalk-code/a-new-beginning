import Image from 'next/image'
import Button from '@/components/ui/Button'
import { HERO_CONTENT, PHONE_LINK, PHONE_NUMBER } from '@/lib/constants'

const HERO_TAGS = ['Men & Women', 'Same-Day Placement', 'MAT-Friendly', '24/7 Support']

export default function HeroSection() {
  return (
    <section className="p-2 lg:p-3">
      <div className="relative isolate overflow-hidden rounded-card text-white lg:min-h-[780px] flex items-end">
        <Image
          src="/hero-home.jpg"
          alt="Craftsman-style sober living home with a front porch, flowers and a large oak tree"
          fill
          sizes="100vw"
          className="object-cover object-[50%_58%] -z-20"
          priority
          quality={85}
        />
        {/* Dark wash so the copy stays readable */}
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(26,34,21,0.35)_0%,rgba(26,34,21,0.62)_45%,rgba(26,34,21,0.9)_100%)] lg:bg-[linear-gradient(90deg,rgba(26,34,21,0.86)_0%,rgba(26,34,21,0.62)_38%,rgba(26,34,21,0.12)_70%,rgba(26,34,21,0)_100%),linear-gradient(0deg,rgba(26,34,21,0.55)_0%,rgba(26,34,21,0)_40%)]"
          aria-hidden="true"
        />

        <div className="w-full max-w-[1376px] mx-auto px-5 lg:px-10 pt-32 lg:pt-40 pb-7 lg:pb-12 grid lg:grid-cols-[1fr_auto] items-end gap-7 lg:gap-10">
          <div className="animate-fade-up">
            <h1 className="text-white font-heading font-normal text-[40px] sm:text-[52px] lg:text-[68px] leading-[1.04] tracking-[-0.045em] max-w-[700px]">
              {HERO_CONTENT.headline}
            </h1>
            <p className="text-[16.5px] lg:text-lg text-white/85 max-w-[520px] mt-5 leading-relaxed">
              {HERO_CONTENT.subheadline}
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <Button href={PHONE_LINK} className="flex-auto sm:flex-none">
                {HERO_CONTENT.ctaSecondary}
              </Button>
              <Button href="/for-referrers" variant="light" className="flex-auto sm:flex-none">
                {HERO_CONTENT.ctaPrimary}
              </Button>
            </div>

            <p className="flex items-center gap-2.5 mt-5 text-[14.5px] text-white/85">
              <span className="w-2 h-2 rounded-full bg-[#9FD18B] shadow-[0_0_0_4px_rgba(159,209,139,0.25)]" aria-hidden="true" />
              <a href={PHONE_LINK} className="font-semibold text-white hover:underline">
                {PHONE_NUMBER}
              </a>
              · answered 24/7
            </p>

            <div className="inline-flex items-center gap-4 mt-8 lg:mt-14 bg-[rgba(23,29,19,0.55)] backdrop-blur-md border border-white/[0.14] rounded-2xl py-3.5 pl-3.5 pr-5">
              <Image src="/logo.png" alt="" width={54} height={54} className="w-12 h-12 lg:w-[54px] lg:h-[54px] rounded-full bg-white" />
              <div>
                <p className="font-heading text-2xl lg:text-[30px] leading-none tracking-[-0.04em]">Since 2015</p>
                <p className="text-[13px] text-white/75 mt-1.5">Florida non-profit · Tampa Bay</p>
              </div>
            </div>
          </div>

          <ul className="flex flex-wrap lg:justify-end gap-2 lg:gap-2.5 lg:max-w-[380px]" aria-label="Highlights">
            {HERO_TAGS.map((tag) => (
              <li
                key={tag}
                className="bg-white/[0.16] backdrop-blur-md border border-white/[0.22] rounded-full px-3.5 py-2 lg:px-4 lg:py-2.5 text-[13px] lg:text-sm font-medium text-white"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
