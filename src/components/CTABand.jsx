import { Eyebrow, LinkBtn, Reveal } from './ui'

// Full-bleed dark band used to close pages.
export default function CTABand({
  eyebrow = 'Get Started',
  title = 'Ready to Scale Your Revenue?',
  text = 'Get a free growth audit and discover how to improve your digital marketing ROI.',
  primary = { to: '/offer', label: 'Get Free Audit' },
  secondary = { to: '/service', label: 'View Services' },
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-emerald-night py-24 text-paper sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-[0.07] lg:block" style={{ backgroundImage: 'repeating-linear-gradient(135deg, #e3c57e 0 1px, transparent 1px 22px)' }} />
      <div className="wrap relative">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="display-lg mt-6 max-w-3xl text-paper">{title}</h2>
          {text ? <p className="lede mt-6 max-w-xl">{text}</p> : null}
          <div className="mt-10 flex flex-wrap gap-4">
            <LinkBtn to={primary.to} variant="gold">{primary.label}</LinkBtn>
            {secondary ? <LinkBtn to={secondary.to} variant="light">{secondary.label}</LinkBtn> : null}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
