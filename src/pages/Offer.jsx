import { Check } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import PageHero from '../components/PageHero'
import Frame from '../components/Frame'
import Accordion from '../components/Accordion'
import { Eyebrow, LinkBtn, Reveal, SectionHead } from '../components/ui'
import { images } from '../content/services'
import { offer } from '../content/site'
import { tiers } from '../content/extra'

export default function Offer() {
  usePageTitle('Growth & Monetisation Blueprint')
  return (
    <>
      <PageHero eyebrow="Offer" title={offer.title} intro={offer.intro}>
        <Reveal delay={0.25} className="mt-9">
          <LinkBtn to="/contact" variant="solid">{offer.cta}</LinkBtn>
        </Reveal>
      </PageHero>

      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Blueprint</Eyebrow>
              <h2 className="display-md mt-5">{offer.includesTitle}</h2>
            </Reveal>
            <ul className="mt-8 divide-y divide-rule border-y border-rule">
              {offer.includes.map((x, i) => (
                <Reveal as="li" key={x} delay={0.03 * i} className="flex gap-4 py-4 leading-relaxed text-ink-soft">
                  <Check size={17} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />{x}
                </Reveal>
              ))}
            </ul>
          </div>
          <Frame src={images.plan} alt="Growth Plan" caption="Growth Plan" label="Fig. I" aspect="aspect-[4/5]" className="lg:col-span-5 lg:col-start-8" />
        </div>
      </section>

      <section className="on-dark bg-emerald-night py-24 text-paper sm:py-32">
        <div className="wrap">
          <Reveal className="max-w-3xl">
            <Eyebrow>Plans</Eyebrow>
            <h2 className="display-lg mt-6 text-paper">{offer.plansTitle}</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-3">
            {tiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1} className="flex flex-col bg-emerald-night p-8 md:first:pl-0">
                <p aria-hidden="true" className="font-display text-3xl font-semibold text-gold-light">{['I', 'II', 'III'][i]}</p>
                <h3 className="mt-3 font-display text-2xl text-paper">{t.name}</h3>
                <p className="mt-2 font-display text-4xl font-semibold text-gold-light">{t.price}</p>
                <ul className="mt-5 space-y-3 text-[#cdd8cf]">
                  {t.items.map((it) => (
                    <li key={it} className="flex gap-3"><Check size={16} className="mt-1 shrink-0 text-gold-light" aria-hidden="true" />{it}</li>
                  ))}
                </ul>
                <div className="mt-8">
                  <LinkBtn to="/contact" variant="light">Choose {t.name}</LinkBtn>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="wrap">
          <SectionHead eyebrow="Questions" title={offer.faqTitle} />
          <Reveal className="mt-12 max-w-4xl" delay={0.1}>
            <Accordion items={offer.faqs} />
          </Reveal>
        </div>
      </section>

    </>
  )
}
