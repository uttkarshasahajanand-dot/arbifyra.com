import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import PageHero from '../components/PageHero'
import ConfigForm from '../components/ConfigForm'
import CTABand from '../components/CTABand'
import { BulletList, CheckList, StatGrid } from '../components/blocks'
import { Eyebrow, Reveal, SectionHead } from '../components/ui'
import { quoteForms, quoteSwitcher } from '../content/forms'

const Label = ({ children }) => <p className="mt-6 text-[0.72rem] font-medium uppercase tracking-nav text-ink">{children}</p>

function Switcher({ formKey }) {
  return (
    <nav aria-label="Choose a quote form" className="mt-10">
      <ul className="flex flex-wrap gap-3">
        {quoteSwitcher.map((s) => (
          <li key={s.key}>
            <Link
              to={s.to}
              aria-current={s.key === formKey ? 'page' : undefined}
              className={`inline-block border px-4 py-2 text-[0.72rem] font-medium uppercase tracking-nav transition-colors ${s.key === formKey ? 'border-emerald bg-emerald text-paper' : 'border-rule text-ink hover:border-gold'}`}
            >
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function General({ cfg }) {
  return (
    <>
      <PageHero eyebrow="Get Quote" title={cfg.title} intro={cfg.lead}>
        <Switcher formKey="general" />
      </PageHero>
      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>{cfg.includesTitle}</Eyebrow>
            <CheckList items={cfg.includes} className="mt-6 !space-y-4 !text-base leading-relaxed" />
            <p className="mt-8 border-l-2 border-gold pl-4 text-sm leading-relaxed text-ink-mute">{cfg.note}</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <ConfigForm key="general" fields={cfg.fields} submitLabel={cfg.submit} successTitle="Your request looks complete" />
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Platform({ cfg, formKey }) {
  let n = 0
  const numeral = () => ['I', 'II', 'III', 'IV'][n++]
  return (
    <>
      <PageHero eyebrow={cfg.badge} title={cfg.title} intro={cfg.lead}>
        <Switcher formKey={formKey} />
      </PageHero>

      <section className="border-t border-rule bg-cream py-24 sm:py-28">
        <div className="wrap">
          <SectionHead numeral={numeral()} eyebrow="Partners" title={cfg.partnersTitle} intro={cfg.partnersLead} />
          <div className="mt-14 grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
            {cfg.partners.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 0.06} className="border-b border-r border-rule bg-paper p-7 sm:p-8">
                <h3 className="font-display text-xl leading-snug sm:text-2xl">{p.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.description}</p>
                <Label>{cfg.featuresLabel}</Label>
                <BulletList items={p.features} className="mt-3" />
                <Label>{cfg.benefitsLabel}</Label>
                <CheckList items={p.benefits} className="mt-3" />
                {p.stats ? (
                  <>
                    <Label>{cfg.statsLabel}</Label>
                    <BulletList items={p.stats} className="mt-3" />
                  </>
                ) : null}
                {p.revenue ? <p className="mt-6 font-display text-lg font-semibold text-emerald">{p.revenue}</p> : null}
              </Reveal>
            ))}
          </div>
          <StatGrid items={cfg.stats} className="mt-10" />
        </div>
      </section>

      {cfg.strategies ? (
        <section className="border-t border-rule py-24 sm:py-28">
          <div className="wrap">
            <SectionHead numeral={numeral()} eyebrow="Framework" title={cfg.frameworkTitle} intro={cfg.frameworkLead} />
            <div className="mt-14 grid border-l border-t border-rule sm:grid-cols-2">
              {cfg.strategies.map((s, i) => (
                <Reveal key={s.title} delay={(i % 2) * 0.06} className="border-b border-r border-rule p-7 sm:p-8">
                  <h3 className="font-display text-xl leading-snug sm:text-2xl">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{s.description}</p>
                  <BulletList items={s.features} className="mt-5" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-rule bg-cream py-24 sm:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Request a quote</Eyebrow>
            <h2 className="display-md mt-5">{cfg.formTitle}</h2>
            <p className="lede mt-4">{cfg.formLead}</p>
            <p className="mt-8 border-l-2 border-gold pl-4 text-sm leading-relaxed text-ink-mute">{cfg.note}</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            {/* key resets the form when switching between the quote pages */}
            <ConfigForm key={formKey} fields={cfg.fields} submitLabel={cfg.submit} successTitle="Your request looks complete" />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-rule py-24 sm:py-28">
        <div className="wrap">
          <SectionHead eyebrow="Why choose us" title={cfg.whyTitle} intro={cfg.whyLead} />
          <div className="mt-14 grid gap-x-14 sm:grid-cols-2 lg:grid-cols-4">
            {cfg.why.map((w, i) => (
              <Reveal key={w.title} delay={(i % 4) * 0.08} className="border-t border-rule py-7">
                <h3 className="font-display text-2xl">{w.title}</h3>
                <p className="mt-2.5 leading-relaxed text-ink-soft">{w.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Get Started"
        title={cfg.cta.title}
        text={cfg.cta.text}
        primary={{ to: '/contact', label: cfg.cta.primary }}
        secondary={{ to: '/contact', label: cfg.cta.secondary }}
      />
    </>
  )
}

export default function Quote({ formKey = 'general' }) {
  const cfg = quoteForms[formKey]
  usePageTitle(cfg.title)
  return formKey === 'general' ? <General cfg={cfg} /> : <Platform cfg={cfg} formKey={formKey} />
}
