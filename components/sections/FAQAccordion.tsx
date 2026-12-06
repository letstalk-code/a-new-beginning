'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'
import LineIcon from '@/components/ui/LineIcon'
import { FAQS, PHONE_LINK, PHONE_NUMBER, TEXT_LINK } from '@/lib/constants'

interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  title?: string
  subtitle?: string
  faqs?: FAQItem[]
}

export default function FAQAccordion({
  title = 'Frequently Asked Questions',
  subtitle = 'Find answers to common questions about our sober living homes.',
  faqs = FAQS,
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="bg-sand-100 py-24 lg:py-28">
      <div className="max-w-[1376px] mx-auto px-5 lg:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-9 lg:gap-[60px] items-start">
        <AnimatedSection className="lg:sticky lg:top-32 flex flex-col gap-8 lg:gap-10">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">{title}</h2>
            <p className="text-[17px] leading-relaxed max-w-[460px]">{subtitle}</p>
          </div>
          <div className="bg-sage-100 rounded-card p-7">
            <h3 className="font-heading font-medium text-[22px] leading-tight tracking-[-0.02em]">Still have questions?</h3>
            <p className="text-[15px] mt-2.5 leading-relaxed">
              Our admissions line is answered 24/7. Call or text and we&apos;ll talk it through.
            </p>
            <div className="flex flex-wrap gap-2.5 mt-6">
              <Button href={PHONE_LINK}>Call {PHONE_NUMBER}</Button>
              <Button href={TEXT_LINK} variant="outline">
                Text Us
              </Button>
            </div>
          </div>
        </AnimatedSection>

        <div className="flex flex-col gap-2.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={index} className="bg-white rounded-2xl">
                <button
                  type="button"
                  className="w-full flex items-center gap-4 px-5 lg:px-[22px] py-5 text-left font-heading font-medium text-[16.5px] lg:text-[17.5px] leading-snug tracking-[-0.02em] text-ink rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-terra-500"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={`w-[30px] h-[30px] flex-none rounded-full bg-terra-700 text-white grid place-items-center transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <LineIcon name={isOpen ? 'minus' : 'plus'} className="w-3.5 h-3.5" />
                  </span>
                  {faq.question}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 lg:pl-[68px] lg:pr-[22px] pb-5 text-[15.5px] leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
