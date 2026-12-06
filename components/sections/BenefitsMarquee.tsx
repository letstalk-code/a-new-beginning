import LineIcon from '@/components/ui/LineIcon'

const ITEMS = [
  'Same-Day Placement',
  'MAT-Friendly',
  "Separate Men's & Women's Homes",
  'Utilities & Drug Testing Included',
  'No Move-In Fee',
  '24/7 Support',
]

// Decorative scrolling strip; the same facts appear elsewhere on the page, so it is hidden from screen readers.
export default function BenefitsMarquee() {
  const group = (
    <div className="flex items-center flex-none">
      {ITEMS.map((item) => (
        <span
          key={item}
          className="flex items-center gap-7 pr-7 text-[15px] font-medium tracking-[0.06em] uppercase text-ink whitespace-nowrap"
        >
          {item}
          <LineIcon name="spark" className="w-[18px] h-[18px] text-terra-700" />
        </span>
      ))}
    </div>
  )

  return (
    <div className="bg-white overflow-hidden py-5 border-y border-ink/10" aria-hidden="true">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {group}
        {group}
      </div>
    </div>
  )
}
