import { Award, Clock, MessageCircle } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import Frame from '../components/Frame'
import Tabs from '../components/Tabs'
import CTABand from '../components/CTABand'
import { AdBanner, BulletList, StatGrid, TestimonialSection, TrustBadges } from '../components/blocks'
import { Eyebrow, LinkBtn, Reveal, SectionHead, TextLink } from '../components/ui'
import { images } from '../content/services'
import { O } from '../content/original'
import { home, process } from '../content/site'
import { whyItems } from '../content/extra'

const whyIcons = [Award, Clock, MessageCircle]

const Hero = () => (
  <section className="pb-20 pt-32 sm:pt-40 lg:pb-28">
    <div className="wrap grid items-end gap-14 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        <Reveal immediate>
          <Eyebrow>{O.home.badge}</Eyebrow>
        </Reveal>
        <Reveal delay={0.1} immediate>
          <h1 className="display-xl mt-7">
            {home.headline[0]} <em className="not-italic text-gold-deep">{home.headline[1]}</em>
            <br className="hidden sm:block" /> {home.headline[2]}
          </h1>
        </Reveal>
        <Reveal delay={0.25} immediate>
          <p className="lede mt-8 max-w-xl">{home.description}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <LinkBtn to="/contact" variant="solid">{home.primaryCta}</LinkBtn>
            <TextLink to="/service">{home.secondaryCta}</TextLink>
          </div>
          <TrustBadges items={O.home.trust} className="mt-10" />
        </Reveal>
      </div>
      <div className="lg:col-span-5">
        <Frame src={images.hero} alt="Sunlit desk and open workspace" aspect="aspect-[4/5]" priority />
      </div>
    </div>
  </section>
)

const GrowthEngine = () => {
  const g = O.home.growth
  return (
    <section aria-labelledby="growth-h" className="border-t border-rule bg-cream py-24 sm:py-32">
      <div className="wrap">
        <SectionHead numeral="I" eyebrow="Our services" title={<span id="growth-h">{g.title}</span>} intro={g.lead} />
        <AdBanner ad={g.ad} className="mt-14" />
        <div className="mt-16 space-y-20 sm:space-y-28">
          {g.cards.map((s, i) => (
            <article key={s.title} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <Frame
                src={s.image}
                alt={s.title}
                caption={s.title}
                label={`Fig. ${String(i + 1).padStart(2, '0')}`}
                aspect="aspect-[4/3]"
                className={`lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`}
              />
              <Reveal className={`lg:col-span-5 ${i % 2 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8'}`}>
                <p aria-hidden="true" className="font-display text-5xl font-semibold text-gold">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="display-md mt-3">{s.title}</h3>
                <p className="lede mt-4">{s.description}</p>
                <BulletList items={s.features} className="mt-6 border-t border-rule pt-5" />
                <div className="mt-7">
                  <TextLink to={s.link}>Learn More</TextLink>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const Why = () => (
  <section className="py-24 sm:py-32">
    <div className="wrap">
      <SectionHead numeral="II" eyebrow="Why choose us" title={O.home.why.title} intro={O.home.why.lead} />
      <div className="mt-16 grid gap-x-14 sm:grid-cols-2 lg:grid-cols-3">
        {whyItems.map((w, i) => {
          const Icon = whyIcons[i]
          return (
            <Reveal key={w.title} delay={(i % 3) * 0.1} className="border-t border-rule py-8">
              <div className="flex gap-5">
                <Icon size={22} strokeWidth={1.6} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl">{w.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-ink-soft">{w.text}</p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </div>
  </section>
)

const Process = () => (
  <section className="border-t border-rule bg-cream py-24 sm:py-32">
    <div className="wrap">
      <SectionHead numeral="III" eyebrow="Our process" title={O.home.process.title} intro={O.home.process.lead} />
      <Reveal className="mt-14" delay={0.1}>
        <Tabs items={process} />
      </Reveal>
    </div>
  </section>
)

const Band = () => (
  <section className="on-dark relative overflow-hidden bg-emerald-night py-24 text-paper sm:py-32">
    <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full border border-gold/20" />
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-16 h-[28rem] w-[28rem] rounded-full border border-gold/15" />
    <div className="wrap relative">
      <Reveal className="max-w-3xl">
        <Eyebrow>How we work</Eyebrow>
        <h2 className="display-lg mt-6 text-paper">{O.home.engineHead.title}</h2>
        <p className="lede mt-5">{O.home.engineHead.lead}</p>
      </Reveal>
      <div className="mt-16 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
        {O.home.engine.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1} className="bg-emerald-night p-6 sm:p-8 lg:first:pl-0 lg:last:pr-0">
            <img src={p.image} alt={p.title} loading="lazy" width="300" height="200" className="mb-6 aspect-[3/2] w-full border border-white/15 object-cover opacity-90" />
            <p aria-hidden="true" className="font-display text-4xl font-semibold text-gold-light">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-4 font-display text-2xl text-paper">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-[#cdd8cf]">{p.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

export default function Home() {
  usePageTitle('')
  return (
    <>
      <Hero />
      <GrowthEngine />
      <Why />
      <Process />
      <Band />
      <TestimonialSection numeral="IV" eyebrow="Testimonials" title={O.home.stories.title} intro={O.home.stories.lead} items={O.home.testimonials} alt={false} />
      <section className="border-t border-rule bg-cream py-20 sm:py-24">
        <div className="wrap">
          <StatGrid items={O.home.stats.map((x) => ({ value: x.number, label: x.label }))} />
        </div>
      </section>
      <CTABand
        title={O.cta.title}
        text={O.cta.text}
        primary={{ to: '/contact', label: O.cta.primary }}
        secondary={{ to: '/service', label: O.cta.secondary }}
      />
    </>
  )
}
