import usePageTitle from '../hooks/usePageTitle'
import { Eyebrow, LinkBtn, Reveal } from '../components/ui'
import { services } from '../content/services'
import { Link } from 'react-router-dom'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="pb-28 pt-36 sm:pt-44">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Eyebrow>404</Eyebrow>
          <h1 className="display-xl mt-6">Page <em className="not-italic text-gold-deep">Not Found</em></h1>
          <div className="mt-10 flex flex-wrap gap-4">
            <LinkBtn to="/" variant="solid">Home</LinkBtn>
            <LinkBtn to="/service">Services</LinkBtn>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <p className="text-[0.7rem] uppercase tracking-eyebrow text-ink-mute">Services</p>
          <ul className="mt-4 divide-y divide-rule border-y border-rule">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/service/${s.slug}`} className="flex items-baseline gap-4 py-4 font-display text-xl hover:text-emerald">
                  <span className="w-8 text-gold-deep">{s.numeral}</span>{s.title}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
