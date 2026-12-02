import { Link, useLocation } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import PageHero from '../components/PageHero'
import ConfigForm from '../components/ConfigForm'
import { Reveal, TextLink } from '../components/ui'
import { applyFields } from '../content/forms'
import { O } from '../content/original'

const a = O.apply

export default function CareerApply() {
  usePageTitle(a.title)
  const { state } = useLocation()
  const role = a.positions.includes(state?.role) ? state.role : ''
  return (
    <>
      <PageHero eyebrow="Career" title={a.title} intro={a.lead} />
      <section className="pb-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="leading-relaxed text-ink-soft">{a.privacy}</p>
            <p className="mt-5 border-l-2 border-gold pl-4 leading-relaxed text-ink-soft">{a.tip}</p>
            <div className="mt-6"><TextLink to="/career/career-openings">Back to open roles</TextLink></div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <ConfigForm
              fields={applyFields}
              initial={{ position: role, currentlyWorking: a.fields.no }}
              submitLabel="Submit Application"
              successTitle="Your application looks complete"
              actions={<Link to="/career/career-openings" className="btn-outline">{a.cancel}</Link>}
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
