import usePageTitle from '../hooks/usePageTitle'
import PageHero from '../components/PageHero'
import { brand } from '../brand'
import { privacy } from '../content/site'
import { O } from '../content/original'

export default function PrivacyPolicy() {
  usePageTitle('Privacy Policy')
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy">
        <p className="mt-8 text-sm uppercase tracking-eyebrow text-ink-mute">Last updated: {new Date().toLocaleDateString()}</p>
      </PageHero>
      <section className="pb-28">
        <div className="wrap">
          <div className="prose-legal max-w-3xl">
            {privacy.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((t, i) => <p key={i} className="mb-3">{t}</p>)}
                {s.list ? <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul> : null}
              </section>
            ))}
            <section>
              <h2>10. Contact Us</h2>
              <p>{O.privacy.contactLead}</p>
              <p className="mt-3 border-l-2 border-gold pl-4">
                Email: <a className="underline decoration-gold underline-offset-4" href={`mailto:${brand.email}`}>{brand.email}</a><br />
                Phone: {O.privacy.phone}<br />
                Address: {brand.address}
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  )
}
