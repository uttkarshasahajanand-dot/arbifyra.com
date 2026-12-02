import { Mail, Clock, MapPin, Phone, Facebook, Twitter, Linkedin } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import PageHero from '../components/PageHero'
import ConfigForm from '../components/ConfigForm'
import Accordion from '../components/Accordion'
import { Eyebrow, Reveal } from '../components/ui'
import { contactFields } from '../content/forms'
import { O } from '../content/original'
import { contactFaqs } from '../content/site'

const c = O.contact
const icons = { Phone, Email: Mail, Address: MapPin, 'Business Hours': Clock }
const socials = [['Facebook', Facebook], ['Twitter', Twitter], ['LinkedIn', Linkedin]]

export default function Contact() {
  usePageTitle('Contact')
  return (
    <>
      <PageHero eyebrow="Contact" title={c.title} intro={c.lead} />

      <section className="pb-24 sm:pb-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <dl className="divide-y divide-rule border-y border-rule">
              {c.info.map((i) => {
                const Ic = icons[i.title] || Mail
                return (
                  <div key={i.title} className="flex gap-4 py-6">
                    <Ic size={18} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <dt className="text-[0.7rem] uppercase tracking-nav text-ink-mute">{i.title}</dt>
                      {i.details.map((x) => (
                        <dd key={x} className="mt-1 break-words text-ink">
                          {i.title === 'Email' ? <a className="break-all font-display text-xl text-ink hover:text-emerald" href={`mailto:${x}`}>{x}</a> : x}
                        </dd>
                      ))}
                      <dd className="mt-1 text-sm text-ink-mute">{i.description}</dd>
                    </div>
                  </div>
                )
              })}
            </dl>

            <div className="mt-10">
              <h2 className="font-display text-xl">{c.findUs.title}</h2>
              <div className="mt-4 border border-rule bg-paper p-2">
                <iframe title={c.findUs.mapTitle} src={c.findUs.map} loading="lazy" className="h-60 w-full border-0" />
              </div>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-xl">{c.followUs}</h2>
              <ul className="mt-4 flex gap-3">
                {socials.map(([n, Ic]) => (
                  <li key={n}>
                    <a href="#" aria-label={n} className="grid h-10 w-10 place-items-center border border-rule text-ink transition-colors hover:border-gold hover:text-emerald">
                      <Ic size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 space-y-8">
              {[c.quick, c.free].map((q) => (
                <div key={q.title} className="border-l-2 border-gold pl-5">
                  <h2 className="font-display text-xl">{q.title}</h2>
                  <p className="mt-2 leading-relaxed text-ink-soft">{q.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <h2 className="display-md mb-6">{c.formTitle}</h2>
            <ConfigForm fields={contactFields} submitLabel={c.submit} successTitle="Your message looks complete" />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-rule bg-cream py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="display-md mt-5">{c.faqTitle}</h2>
          </Reveal>
          <div className="lg:col-span-8">
            <Accordion items={contactFaqs} />
          </div>
        </div>
      </section>
    </>
  )
}
