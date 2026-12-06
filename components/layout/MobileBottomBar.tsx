'use client'

import Link from 'next/link'
import { PHONE_LINK, TEXT_LINK } from '@/lib/constants'

const itemClass =
  'flex-1 flex items-center justify-center gap-2 h-12 rounded-full text-sm font-semibold transition-colors'

export default function MobileBottomBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed bottom-3 left-3 right-3 lg:hidden z-50 bg-white rounded-full p-1.5 flex gap-1.5 shadow-[0_10px_40px_-8px_rgba(31,36,25,0.35)]"
    >
      <a href={PHONE_LINK} className={`${itemClass} bg-terra-700 text-white hover:bg-terra-800`}>
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
        Call
      </a>

      <a href={TEXT_LINK} className={`${itemClass} bg-sand-100 text-ink hover:bg-sand-200/60`}>
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
        Text
      </a>

      <Link href="/for-referrers" className={`${itemClass} bg-sand-100 text-ink hover:bg-sand-200/60`}>
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
        </svg>
        Refer
      </Link>
    </nav>
  )
}
