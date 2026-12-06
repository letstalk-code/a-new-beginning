'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { NAV_LINKS, PHONE_LINK, PHONE_NUMBER } from '@/lib/constants'
import Button from '@/components/ui/Button'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-3 lg:top-5 left-0 right-0 z-50 px-3 sm:px-5 lg:px-8">
      <nav
        className={`max-w-[1340px] mx-auto bg-white shadow-[0_10px_40px_-12px_rgba(31,36,25,0.25)] ${
          mobileMenuOpen ? 'rounded-[24px]' : 'rounded-full'
        }`}
      >
        <div className="flex items-center gap-6 pl-3 pr-2 py-2">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2.5" aria-label="A New Beginning Sober Living home page">
            <Image
              src="/logo.png"
              alt=""
              width={44}
              height={44}
              className="h-10 w-10 lg:h-11 lg:w-11"
              priority
            />
            <span className="flex flex-col leading-none">
              <span className="font-heading text-[15px] lg:text-base font-semibold tracking-[-0.02em] text-ink">
                A New Beginning
              </span>
              <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-terra-700">
                Sober Living
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 mx-auto">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-ink hover:bg-sand-100 transition-colors text-[14.5px] font-medium px-3.5 py-2 rounded-full"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href={PHONE_LINK}
              className="hidden xl:flex items-center gap-2 text-ink hover:text-terra-700 transition-colors text-[14.5px] font-semibold whitespace-nowrap"
            >
              <svg className="w-4 h-4 text-terra-700" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {PHONE_NUMBER}
            </a>
            <Button href="/for-referrers" size="sm" className="h-[46px]">
              Refer Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden ml-auto w-11 h-11 rounded-full bg-sand-100 text-ink flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden px-3 pb-4 pt-2 border-t border-ink/10">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-ink hover:bg-sand-100 transition-colors font-medium py-3 px-3 rounded-xl text-[15px]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 mt-2 border-t border-ink/10 flex flex-col gap-2">
                <Button href="/for-referrers" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                  Refer a Client
                </Button>
                <Button href={PHONE_LINK} variant="outline" className="w-full">
                  Call {PHONE_NUMBER}
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
