'use client'

import { useRef, useState, KeyboardEvent } from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'
import LineIcon from '@/components/ui/LineIcon'
import { WHO_WE_HELP, PHONE_LINK } from '@/lib/constants'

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
    <section className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <span className="eyebrow">Who We Help</span>
          <h2 className="section-title">A Partner for Every Referral</h2>
          <p className="section-subtitle">
            We partner with professionals and families to provide quality recovery housing.
          </p>
        </AnimatedSection>

        <AnimatedSection className="max-w-4xl mx-auto">
          <div
            role="tablist"
            aria-label="Who we help"
            className="grid grid-cols-2 md:grid-cols-4 gap-2 p-1.5 bg-sand-100 rounded-xl border border-sand-200/70"
          >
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
                className={`px-3 py-3 rounded-lg text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-500 ${
                  active === i
                    ? 'bg-white text-forest-900 shadow-sm'
                    : 'text-olive-700 hover:text-forest-900'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div
            id="who-panel"
            role="tabpanel"
            aria-labelledby={`who-tab-${active}`}
            className="mt-6 p-8 lg:p-10 bg-white rounded-xl border border-sand-200/70 grid md:grid-cols-5 gap-8 items-center"
          >
            <div className="md:col-span-3">
              <h3 className="font-heading text-2xl font-semibold text-forest-900 mb-3">
                {current.title}
              </h3>
              <p className="text-olive-700 leading-relaxed mb-6">{current.description}</p>
              <ul className="space-y-3">
                {current.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-forest-900">
                    <LineIcon name="check" className="w-5 h-5 mt-0.5 text-terra-700 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2 flex flex-col gap-3">
              <Button href="/for-referrers" className="w-full">
                Refer a Client
              </Button>
              <Button href={PHONE_LINK} variant="outline" className="w-full">
                Call Us
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
