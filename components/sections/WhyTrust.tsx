import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import LineIcon from '@/components/ui/LineIcon'

const FEATURES = [
  {
    icon: 'clock',
    title: 'Structured daily life',
    text: 'A recovery meeting every day, shared chores, and a 10:00 PM weekday curfew.',
  },
  {
    icon: 'shield',
    title: 'Safe, drug-free homes',
    text: 'Random drug testing twice a week, included at no extra cost.',
  },
  {
    icon: 'pill',
    title: 'MAT-friendly',
    text: 'We accept residents on Suboxone and Naltrexone.',
  },
  {
    icon: 'phone',
    title: 'Support 24/7',
    text: 'House managers on-site and an admissions line that answers around the clock.',
  },
]

export default function WhyTrust() {
  return (
    <section className="bg-white py-24 lg:py-28" aria-labelledby="why-title">
      <div className="max-w-[1376px] mx-auto px-5 lg:px-8 grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-[72px] items-center">
        <AnimatedSection className="relative rounded-card overflow-hidden aspect-[4/3.4] lg:aspect-[1/1.02]">
          <Image
            src="/hero-home.jpg"
            alt="Sober living home porch surrounded by flowers"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[50%_60%]"
          />
          <div className="absolute left-4 bottom-4 bg-white rounded-[14px] px-4 py-3.5 flex items-center gap-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.25)]">
            <Image src="/logo.png" alt="" width={44} height={44} className="w-11 h-11" />
            <div>
              <p className="font-heading font-medium text-[15px] text-ink tracking-[-0.02em]">Florida non-profit</p>
              <p className="text-[12.5px]">Established 2015</p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <span className="eyebrow eyebrow-ivory">Why trust us</span>
          <h2 id="why-title" className="section-title">
            Why families and professionals trust us
          </h2>
          <p className="text-[17px] leading-relaxed max-w-[520px]">
            We partner with professionals and families to provide quality recovery housing.
          </p>

          <div className="grid sm:grid-cols-2 gap-x-7 gap-y-7 mt-10 lg:mt-12">
            {FEATURES.map((f, i) => (
              <div key={f.title}>
                <span
                  className={`w-[52px] h-[52px] rounded-[14px] grid place-items-center ${
                    i % 2 === 0 ? 'bg-terra-700 text-white' : 'bg-sage-100 text-forest-600'
                  }`}
                >
                  <LineIcon name={f.icon} className="w-[22px] h-[22px]" />
                </span>
                <h3 className="font-heading font-medium text-[19px] leading-tight tracking-[-0.02em] mt-4">{f.title}</h3>
                <p className="text-[14.5px] leading-relaxed mt-2">{f.text}</p>
              </div>
            ))}
          </div>

          <p className="inline-flex items-center gap-2.5 mt-10 px-4 py-3 rounded-full bg-sand-100 text-sm font-semibold text-ink">
            <LineIcon name="leaf" className="w-[18px] h-[18px] text-terra-700" />
            No move-in fee · utilities and drug testing included
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
