import { Link, useParams } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import PageHero from '../components/PageHero'
import Frame from '../components/Frame'
import CTABand from '../components/CTABand'
import NotFound from './NotFound'
import { CardBlock } from '../components/blocks'
import { Eyebrow, LinkBtn, Reveal } from '../components/ui'
import { getService, services } from '../content/services'
import { O } from '../content/original'

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = getService(slug)
  const d = O.detail[slug]
  usePageTitle(d ? d.title : 'Page not found')
  if (!s || !d) return <NotFound />
  const others = services.filter((x) => x.slug !== s.slug)
  return (
    <>
      <PageHero eyebrow={d.badge} title={d.title} intro={d.lead} numeral={s.numeral} />

      {d.intro ? (
        <section className="pb-24 sm:pb-32">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Frame src={s.image} alt={`${d.title} illustration photo`} caption={s.caption} label={`Fig. ${s.numeral}`} aspect="aspect-[4/5]" className="lg:col-span-5" />
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-5">
                {d.intro.map((p, i) => (
                  <Reveal key={p} delay={0.06 * i}>
                    <p className="lede">{p}</p>
                  </Reveal>
                ))}
              </div>
              {d.start ? (
                <Reveal delay={0.2} className="mt-9">
                  <LinkBtn to={d.start.to} variant="solid">{d.start.label}</LinkBtn>
                </Reveal>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {d.blocks.map((b, i) => (
        <CardBlock key={`${b.heading}-${i}`} block={b} numeral={['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][i]} eyebrow="In detail" alt={i % 2 === 0} />
      ))}

      <section className="border-t border-rule py-16">
        <div className="wrap">
          <Eyebrow>Other services</Eyebrow>
          <ul className="mt-8 grid gap-px bg-rule md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug} className="bg-paper">
                <Link to={`/service/${o.slug}`} className="group block p-7 transition-colors hover:bg-cream">
                  <span className="font-display text-lg text-gold-deep">{o.numeral}</span>
                  <span className="mt-1 block font-display text-2xl font-semibold group-hover:text-emerald">{o.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {d.cta ? (
        <CTABand eyebrow="Get Started" title={d.cta.title} text={d.cta.text} primary={{ to: d.cta.to, label: d.cta.label }} secondary={null} />
      ) : null}
    </>
  )
}
