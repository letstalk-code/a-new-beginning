import Link from 'next/link'
import Image from 'next/image'
import Button from '@/components/ui/Button'
import { PHONE_NUMBER, PHONE_LINK, EMAIL, EMAIL_LINK, FOOTER_LINKS } from '@/lib/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-forest-900 text-white/70 pt-20 lg:pt-24 pb-24 lg:pb-0 overflow-hidden">
      <div className="max-w-[1376px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1.1fr] gap-12 lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3.5" aria-label="A New Beginning Sober Living home page">
              <Image
                src="/logo.png"
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 rounded-full bg-white"
              />
              <span>
                <span className="block font-heading text-2xl font-medium tracking-[-0.03em] text-white leading-tight">
                  A New Beginning
                </span>
                <span className="block mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-terra-400">
                  Sober Living · Est. 2015
                </span>
              </span>
            </Link>
            <p className="text-[15px] leading-relaxed mt-6 max-w-sm">
              Providing safe, structured sober living environments in Tampa Bay.
              Supporting recovery one day at a time.
            </p>
            <div className="flex flex-col gap-2.5 mt-6 text-[15px]">
              <a href={PHONE_LINK} className="text-white hover:text-terra-400 transition-colors">
                {PHONE_NUMBER}
              </a>
              <a href={EMAIL_LINK} className="text-white hover:text-terra-400 transition-colors break-words">
                {EMAIL}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-medium text-base text-white mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors text-[15px]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-heading font-medium text-base text-white mb-5">Our Locations</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.locations.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors text-[15px]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Help */}
          <div className="bg-forest-800 border border-white/[0.08] rounded-card p-7">
            <h3 className="font-heading font-medium text-[22px] text-white">Get Help Now</h3>
            <p className="text-[15px] mt-2.5 leading-relaxed">
              Ready to take the next step? We&apos;re here 24/7 to help.
            </p>
            <div className="flex flex-wrap gap-2.5 mt-6">
              <Button href="/for-referrers">Refer a Client</Button>
              <Button href={PHONE_LINK} variant="outline-light">Call</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-7 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-sm">
          <p>&copy; {currentYear} A New Beginning Sober Living. All rights reserved.</p>
          <p>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="mx-2" aria-hidden="true">·</span>
            Est. 2015
          </p>
        </div>

        {/* Giant faint wordmark */}
        <div
          className="hidden sm:block font-heading font-medium text-[#EFE6D6] whitespace-nowrap text-center select-none leading-[0.78] tracking-[-0.06em] mt-12 translate-y-[12%] text-[clamp(56px,11.2vw,172px)]"
          aria-hidden="true"
        >
          A New Beginning
        </div>
      </div>
    </footer>
  )
}
