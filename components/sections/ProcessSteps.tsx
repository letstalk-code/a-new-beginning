'use client'

import { useState } from 'react'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { PROCESS_STEPS } from '@/lib/constants'

interface ProcessStepsProps {
  eyebrow?: string
  title?: string
  subtitle?: string
}

export default function ProcessSteps({
  eyebrow = 'Three Simple Steps',
  title = 'How Placement Works',
  subtitle = 'We make the referral process simple and fast so your clients can get the help they need.',
}: ProcessStepsProps) {
  const [open, setOpen] = useState(0)

  return (
    <section className="bg-sand-100 py-24 lg:py-28">
      <div className="max-w-[1376px] mx-auto px-5 lg:px-8">
        <AnimatedSection className="text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-3 mt-12 lg:mt-16">
          <div className="flex flex-col gap-3">
            {PROCESS_STEPS.map((step, i) => {
              const isOpen = open === i
              return (
                <div
                  key={step.number}
                  className={`rounded-card transition-colors duration-300 ${isOpen ? 'bg-terra-700 lg:flex-1' : 'bg-cream'}`}
                >
                  <button
                    type="button"
                    id={`step-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`step-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center gap-4 px-6 py-5 lg:py-[22px] text-left rounded-card focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-400"
                  >
                    <span className="w-10 h-10 flex-none rounded-full bg-white grid place-items-center font-heading font-medium text-[13px] text-ink">
                      {String(step.number).padStart(2, '0')}
                    </span>
                    <span
                      className={`flex-1 font-heading text-xl lg:text-2xl leading-tight tracking-[-0.03em] ${
                        isOpen ? 'text-white' : 'text-ink'
                      }`}
                    >
                      {step.title}
                    </span>
                    <span
                      className={`w-[30px] h-[30px] rounded-full border grid place-items-center transition-transform duration-300 ${
                        isOpen ? 'bg-white border-white rotate-180 text-ink' : 'border-ink/10 text-ink'
                      }`}
                      aria-hidden="true"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`step-panel-${i}`}
                      role="region"
                      aria-labelledby={`step-btn-${i}`}
                      className="px-6 pb-7 text-white/90 text-base"
                    >
                      <p className="border-t border-white/20 pt-6 max-w-[520px] leading-relaxed">{step.description}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="relative rounded-card overflow-hidden min-h-[380px] lg:min-h-[520px]">
            <Image
              src="/home-new-port-richey.jpg"
              alt="Sober living home in a quiet residential neighborhood"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute left-4 right-4 bottom-4 max-w-[400px] ml-auto bg-[rgba(30,38,25,0.6)] backdrop-blur-md border border-white/[0.16] rounded-[14px] px-5 py-4 text-white flex items-center gap-4">
              <span className="font-heading font-light text-[40px] leading-none tracking-[-0.05em] flex-none">8 PM</span>
              <div>
                <p className="text-[11px] tracking-[0.08em] uppercase text-white/70 mb-1">Same-day cutoff</p>
                <p className="text-[14.5px] leading-snug">
                  Arrive by 8:00 PM and qualified residents can move in the day they call.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
