import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import LineIcon from '@/components/ui/LineIcon'

const PARTNERS = ['Windmoor', 'North Tampa Behavioral']

function StatCard({ icon, title, num, text }: { icon: string; title: string; num: string; text: string }) {
  return (
    <article className="bg-white rounded-card p-7 flex flex-col min-h-[320px] lg:min-h-[400px]">
      <span className="w-[46px] h-[46px] rounded-xl bg-sage-100 text-forest-600 grid place-items-center">
        <LineIcon name={icon} className="w-[22px] h-[22px]" />
      </span>
      <h3 className="text-xl font-normal tracking-[-0.02em] mt-5">{title}</h3>
      <p className="font-heading font-light text-[84px] leading-none tracking-[-0.06em] text-ink mt-auto pt-8">{num}</p>
      <p className="text-[14.5px] mt-4 max-w-[260px] leading-relaxed">{text}</p>
    </article>
  )
}

function PhotoCard({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="group relative rounded-card overflow-hidden min-h-[320px] lg:min-h-[400px]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
        className="object-cover motion-safe:group-hover:scale-[1.04] transition-transform duration-700"
      />
      <figcaption className="absolute left-3.5 bottom-3.5 bg-white/90 rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-ink">
        {caption}
      </figcaption>
    </figure>
  )
}

export default function AboutStatement() {
  return (
    <section className="pt-24 lg:pt-32 pb-24 lg:pb-28" aria-labelledby="about-title">
      <div className="max-w-[1376px] mx-auto px-5 lg:px-8">
        <AnimatedSection>
          <span className="eyebrow">About us</span>
          <h2
            id="about-title"
            className="font-heading font-normal text-[28px] sm:text-[36px] lg:text-[46px] leading-[1.2] tracking-[-0.035em] text-muted max-w-[1040px]"
          >
            Recovery starts with a safe place to land.{' '}
            <span className="text-ink">
              We provide structured, supportive sober living for men and women across Tampa Bay,
            </span>{' '}
            one day at a time.
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-12 lg:mt-16">
          <StatCard
            icon="calendar"
            title="Serving Tampa Bay since"
            num="2015"
            text="Over a decade of structured recovery housing as a Florida non-profit."
          />
          <PhotoCard src="/home-tampa.jpg" alt="Exterior of the Tampa sober living home" caption="Tampa" />
          <StatCard
            icon="home"
            title="Locations"
            num="3"
            text="Homes in Tampa, St. Petersburg, and New Port Richey, with separate men's and women's houses."
          />
          <PhotoCard
            src="/home-st-petersburg.jpg"
            alt="Exterior of the St. Petersburg sober living home"
            caption="St. Petersburg"
          />
        </div>

        {/* Clinical partners (text only, no logos) */}
        <div className="text-center mt-20 lg:mt-24">
          <p className="text-[15px]">We refer residents who need clinical care to trusted IOP/PHP partners</p>
          <ul className="flex flex-wrap justify-center gap-3.5 mt-5" aria-label="Clinical partners">
            {PARTNERS.map((name) => (
              <li
                key={name}
                className="inline-flex items-center gap-2.5 h-14 lg:h-16 px-6 lg:px-8 rounded-full bg-sand-100 font-heading font-semibold text-[15px] lg:text-[17px] tracking-[-0.02em] text-ink"
              >
                <LineIcon name="handshake" className="w-[18px] h-[18px] text-terra-700" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
