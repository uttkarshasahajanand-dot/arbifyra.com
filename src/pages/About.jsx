import usePageTitle from '../hooks/usePageTitle'
import PageHero from '../components/PageHero'
import Frame from '../components/Frame'
import CTABand from '../components/CTABand'
import { StatGrid, TestimonialSection } from '../components/blocks'
import { Eyebrow, Reveal, SectionHead } from '../components/ui'
import { images } from '../content/services'
import { O } from '../content/original'

const a = O.about
const mv = (m) => (
  <>
    {m.pre} <strong className="font-semibold text-paper">{m.em}</strong>{m.post.startsWith(',') ? '' : ' '}{m.post}
  </>
)

export default function About() {
  usePageTitle('About')
  return (
    <>
      <PageHero eyebrow={a.badge} title={a.title} intro={a.lead} />

      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Frame src={images.analytics} alt="Our Digital Marketing Team" caption={`${a.roas.value} ${a.roas.label}  /  ${a.revenue.value} ${a.revenue.label}`} label="Fig. I" aspect="aspect-[4/5]" />
          </div>
          <div className="space-y-6 lg:col-span-6 lg:col-start-7">
            <Reveal><Eyebrow>{a.whoTitle}</Eyebrow></Reveal>
            {[a.who1, a.who2].map((p, i) => (
              <Reveal key={p} delay={0.08 * i}>
                <p className={`lede ${i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-gold-deep' : ''}`}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-cream py-20 sm:py-24">
        <div className="wrap">
          <StatGrid items={a.stats.map(([value, label]) => ({ value, label }))} />
        </div>
      </section>

      <section className="on-dark bg-emerald-night py-24 text-paper sm:py-32">
        <div className="wrap">
          <div className="grid gap-12 md:grid-cols-2">
            {[a.mission, a.vision].map((b, i) => (
              <Reveal key={b.title} delay={i * 0.1} className="border-t border-gold/60 pt-6">
                <p aria-hidden="true" className="font-display text-3xl font-semibold text-gold-light">{['I', 'II'][i]}.</p>
                <h2 className="mt-3 font-display text-3xl text-paper">{b.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-[#cdd8cf]">{mv(b)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="wrap">
          <SectionHead numeral="I" eyebrow="Our values" title={a.valuesTitle} intro={a.valuesLead} />
          <div className="mt-14 grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 0.08} className="border-b border-r border-rule p-8 transition-colors duration-500 hover:bg-cream">
                <p aria-hidden="true" className="font-display text-sm font-semibold text-gold-deep">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-display text-2xl">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{v.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-cream py-24 sm:py-32">
        <div className="wrap">
          <SectionHead numeral="II" eyebrow="Our team" title={a.teamTitle} intro={a.teamLead} />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {a.team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08}>
                <Frame src={m.image} alt={m.name} aspect="aspect-square" />
                <h3 className="mt-6 font-display text-2xl">{m.name}</h3>
                <p className="mt-1 text-[0.72rem] font-medium uppercase tracking-nav text-gold-deep">{m.role}</p>
                <p className="mt-2 text-sm text-ink-mute">{m.expertise}</p>
                <p className="mt-3 leading-relaxed text-ink-soft">{m.description}</p>
              </Reveal>
            ))}
          </div>
          <ol className="mt-16 divide-y divide-rule border-y border-rule">
            {a.areas.map((t, i) => (
              <Reveal as="li" key={t.title} delay={0.04 * i} className="grid gap-4 py-8 md:grid-cols-12 md:gap-10">
                <p aria-hidden="true" className="font-display text-4xl font-semibold text-gold md:col-span-2">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-display text-2xl md:col-span-3">{t.title}</h3>
                <p className="leading-relaxed text-ink-soft md:col-span-7">{t.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="on-dark bg-emerald-night py-24 text-paper sm:py-32">
        <div className="wrap">
          <Reveal className="max-w-3xl">
            <Eyebrow>Results</Eyebrow>
            <h2 className="display-lg mt-6 text-paper">{a.achievementsTitle}</h2>
            <p className="lede mt-5">{a.achievementsLead}</p>
          </Reveal>
          <div className="mt-16 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {a.achievements.map((x, i) => (
              <Reveal key={x.title} delay={i * 0.08} className="bg-emerald-night p-6 sm:p-8 lg:first:pl-0 lg:last:pr-0">
                <h3 className="font-display text-2xl text-gold-light">{x.title}</h3>
                <p className="mt-3 leading-relaxed text-[#cdd8cf]">{x.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection numeral="III" eyebrow="Testimonials" title={a.testimonialsTitle} items={a.testimonials} alt={false} />

      <CTABand
        title="Ready to Scale Your Business?"
        text={O.cta.text}
        primary={{ to: '/contact', label: O.cta.primary }}
        secondary={{ to: '/service', label: O.cta.secondary }}
      />
    </>
  )
}
