'use client'

import { useRef, useState, KeyboardEvent } from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'
import { WHO_WE_HELP, PHONE_LINK, PHONE_NUMBER } from '@/lib/constants'

export default function WhoWeHelpTabs() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const current = WHO_WE_HELP[active]

  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const step = e.key === 'ArrowRight' ? 1 : -1
    const next = (active + step + WHO_WE_HELP.length) % WHO_WE_HELP.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section className="py-24 lg:py-28">
      <div className="max-w-[1376px] mx-auto px-5 lg:px-8">
        <AnimatedSection className="text-center">
          <span className="eyebrow">Who We Help</span>
          <h2 className="section-title">A Partner for Every Referral</h2>
          <p className="section-subtitle">
            We partner with professionals and families to provide quality recovery housing.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div role="tablist" aria-label="Who we help" className="flex flex-wrap justify-center gap-2 mt-10 lg:mt-11">
            {WHO_WE_HELP.map((item, i) => (
              <button
                key={item.title}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                id={`who-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls="who-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={onKeyDown}
                className={`h-[46px] px-5 lg:px-[22px] rounded-full border text-[14.5px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-500 focus-visible:ring-offset-2 ${
                  active === i
                    ? 'bg-terra-700 border-terra-700 text-white'
                    : 'bg-white border-ink/10 text-ink hover:border-terra-700'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="mt-7 bg-white rounded-card p-2.5 grid md:grid-cols-[1fr_1.1fr] gap-2.5">
            <div className="relative isolate overflow-hidden rounded-xl bg-forest-900 text-white p-8 lg:p-10 flex flex-col justify-between gap-8 md:min-h-[380px]">
              <div
                className="absolute -right-24 -bottom-24 w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(185,138,99,0.45),rgba(185,138,99,0)_70%)] -z-10"
                aria-hidden="true"
              />
              <div>
                <p className="text-[13px] tracking-[0.08em] uppercase text-white/60">Referral partner</p>
                <h3 className="text-white font-normal text-[28px] lg:text-[40px] leading-[1.1] mt-3.5">{current.title}</h3>
              </div>
              <a href={PHONE_LINK} className="block font-heading font-light text-[28px] lg:text-[40px] leading-none tracking-[-0.04em] text-white hover:text-terra-400 transition-colors">
                <span className="block font-body font-medium text-[13px] tracking-normal text-white/65 mb-2.5">
                  Admissions line, answered 24/7
                </span>
                {PHONE_NUMBER}
              </a>
            </div>

            <div
              id="who-panel"
              role="tabpanel"
              aria-labelledby={`who-tab-${active}`}
              className="px-5 pt-7 pb-6 md:px-9 md:py-10"
            >
              <p className="font-heading text-[22px] lg:text-[28px] leading-[1.3] tracking-[-0.03em] text-ink">
                {current.description}
              </p>
              <ul className="mt-6 mb-8 text-base">
                {current.points.map((point) => (
                  <li key={point} className="tick mt-4 text-ink">
                    {point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2.5">
                <Button href="/for-referrers">Refer a Client</Button>
                <Button href={PHONE_LINK} variant="outline">
                  Call Us
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
