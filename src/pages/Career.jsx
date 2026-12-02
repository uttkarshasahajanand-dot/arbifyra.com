import { useState } from 'react'
import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import PageHero from '../components/PageHero'
import Frame from '../components/Frame'
import CTABand from '../components/CTABand'
import ConfigForm from '../components/ConfigForm'
import { BulletList } from '../components/blocks'
import { Eyebrow, Reveal, SectionHead } from '../components/ui'
import { images } from '../content/services'
import { quickApplyFields } from '../content/forms'
import { O } from '../content/original'
import { careerCta } from '../content/extra'

const c = O.career

export default function Career() {
  usePageTitle('Career')
  const [open, setOpen] = useState(null)
  return (
    <>
      <PageHero eyebrow="Career" title={c.title} intro={c.lead} />

      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Frame src={images.desk} alt="Laptop on a desk beside notes" caption={c.whyTitle} label="Fig. I" aspect="aspect-[4/3]" className="lg:col-span-6" />
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <Eyebrow>{c.whyTitle}</Eyebrow>
              <p className="mt-5 font-display text-2xl font-medium leading-snug text-emerald">{c.whyLead}</p>
              <ul className="mt-8 divide-y divide-rule border-y border-rule">
                {c.benefits.map((v) => (
                  <li key={v.title} className="py-4">
                    <p className="font-display text-xl leading-snug">{v.title}</p>
                    <p className="mt-1 text-ink-soft">{v.description}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-cream py-24 sm:py-32">
        <div className="wrap">
          <SectionHead numeral="I" eyebrow="Careers" title={c.rolesTitle} intro={c.rolesLead} />
          <ul className="mt-14 divide-y divide-rule border-y border-rule">
            {c.roles.map((r, i) => (
              <Reveal as="li" key={r.title} delay={0.04 * i} className="py-9">
                <div className="grid gap-5 md:grid-cols-12 md:gap-10">
                  <p aria-hidden="true" className="font-display text-3xl font-semibold text-gold md:col-span-1">{String(i + 1).padStart(2, '0')}</p>
                  <div className="md:col-span-5">
                    <h3 className="font-display text-2xl leading-snug">{r.title}</h3>
                    <p className="mt-3 text-[0.72rem] font-medium uppercase tracking-nav text-gold-deep">{r.department}</p>
                    <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-mute">
                      <div><dt className="sr-only">Location</dt><dd>{r.location}</dd></div>
                      <div><dt className="sr-only">Type</dt><dd>{r.type}</dd></div>
                      <div><dt className="sr-only">Experience</dt><dd>{r.experience}</dd></div>
                    </dl>
                    <p className="mt-4 leading-relaxed text-ink-soft">{r.description}</p>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-[0.72rem] font-medium uppercase tracking-nav text-ink">{c.requirements}</p>
                    <BulletList items={r.requirements} className="mt-3" />
                  </div>
                  <div className="flex flex-wrap items-start gap-x-6 gap-y-3 md:col-span-2 md:flex-col md:items-end">
                    <button type="button" aria-expanded={open === r.title} onClick={() => setOpen(open === r.title ? null : r.title)} className="textlink">{c.quick}</button>
                    <Link to="/career/apply" state={{ role: r.title }} className="textlink">{c.full}</Link>
                  </div>
                </div>
                {open === r.title ? (
                  <div className="mt-8">
                    <ConfigForm
                      key={r.title}
                      fields={quickApplyFields}
                      initial={{ position: r.title }}
                      intro={c.modalLead}
                      submitLabel="Submit Application"
                      successTitle="Your application looks complete"
                      actions={<button type="button" onClick={() => setOpen(null)} className="btn-outline">{c.cancel}</button>}
                    />
                  </div>
                ) : null}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="wrap">
          <SectionHead numeral="II" eyebrow="How we hire" title={c.hiringTitle} intro={c.hiringLead} />
          <ol className="mt-14 grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {c.hiring.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.06 * i} className="border-b border-r border-rule p-8">
                <p aria-hidden="true" className="font-display text-4xl font-semibold text-gold">{p.step}</p>
                <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTABand
        eyebrow="Career"
        title={careerCta.title}
        text={careerCta.text}
        primary={{ to: '/contact', label: 'Get Started' }}
        secondary={{ to: '/service', label: 'See Services' }}
      />
    </>
  )
}
