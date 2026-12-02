import { Award, Clock, MessageCircle, Shield } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import PageHero from '../components/PageHero'
import Frame from '../components/Frame'
import { AdBanner, CheckList } from '../components/blocks'
import { Eyebrow, Reveal, SectionHead, TextLink } from '../components/ui'
import { O } from '../content/original'

const sv = O.services
const whyIcons = [Clock, MessageCircle, Shield]

export default function Services() {
  usePageTitle('Services')
  return (
    <>
      <PageHero eyebrow={sv.badge} title={sv.title} intro={sv.lead} />

      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <SectionHead numeral="I" eyebrow="Our services" title={sv.engineTitle} intro={sv.engineLead} />
          <AdBanner ad={sv.ad} className="mt-14" />
          <div className="mt-20 space-y-24 sm:space-y-32">
            {sv.cards.map((s, i) => {
              const n = String(i + 1).padStart(2, '0')
              return (
                <article key={s.title} aria-labelledby={`svc-${n}`} className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                  <Reveal className={`lg:col-span-6 ${i % 2 ? 'lg:order-2 lg:col-start-7' : ''}`}>
                    <p aria-hidden="true" className="font-display text-7xl font-semibold leading-none text-gold">{n}</p>
                    <h2 id={`svc-${n}`} className="display-lg mt-5">{s.title}</h2>
                    <p className="lede mt-5">{s.description}</p>
                    <CheckList items={s.features} className="mt-7 border-t border-rule pt-6" />
                    <p className="mt-6 font-display text-xl font-semibold text-emerald">{s.price}</p>
                    <div className="mt-8">
                      <TextLink to={s.link}>{sv.learn}</TextLink>
                    </div>
                  </Reveal>
                  <Frame
                    src={s.image}
                    alt={s.title}
                    caption={s.title}
                    label={`Fig. ${n}`}
                    aspect="aspect-[4/3]"
                    className={`self-center lg:col-span-6 ${i % 2 ? 'lg:order-1 lg:col-start-1' : ''}`}
                  />
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-cream py-24 sm:py-32">
        <div className="wrap">
          <SectionHead numeral="II" eyebrow="Our process" title={sv.processTitle} intro={sv.processLead} />
          <ol className="mt-14 divide-y divide-rule border-y border-rule">
            {sv.process.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.04 * i} className="grid gap-4 py-8 md:grid-cols-12 md:gap-10">
                <p aria-hidden="true" className="font-display text-4xl font-semibold text-gold md:col-span-2">{p.step}</p>
                <h3 className="font-display text-2xl md:col-span-3">{p.title}</h3>
                <p className="leading-relaxed text-ink-soft md:col-span-7">{p.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="on-dark bg-emerald-night py-24 text-paper sm:py-32">
        <div className="wrap">
          <Reveal className="max-w-3xl">
            <Eyebrow>Why choose us</Eyebrow>
            <h2 className="display-lg mt-6 text-paper">{sv.whyTitle}</h2>
            <p className="lede mt-5">{sv.whyLead}</p>
          </Reveal>
          <div className="mt-16 grid gap-px bg-white/15 md:grid-cols-3">
            {sv.whyStats.map(([value, label], i) => (
              <Reveal key={label} delay={i * 0.08} className="bg-emerald-night p-8 md:first:pl-0 md:last:pr-0">
                <Award size={22} strokeWidth={1.6} className="text-gold-light" aria-hidden="true" />
                <p className="mt-5 font-display text-5xl font-semibold text-gold-light">{value}</p>
                <p className="mt-2 text-[#cdd8cf]">{label}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-px grid gap-px bg-white/15 md:grid-cols-3">
            {sv.whyItems.map((w, i) => {
              const Icon = whyIcons[i]
              return (
                <Reveal key={w.title} delay={i * 0.08} className="bg-emerald-night p-8 md:first:pl-0 md:last:pr-0">
                  <Icon size={22} strokeWidth={1.6} className="text-gold-light" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-2xl text-paper">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#cdd8cf]">{w.desc}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
