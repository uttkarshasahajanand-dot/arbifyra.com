import { Link } from 'react-router-dom'
import { Check, Star, ArrowUpRight } from 'lucide-react'
import { Eyebrow, Reveal, SectionHead } from './ui'

// Content blocks built from this site's own tokens and utility classes (paper / cream / ink / rule / emerald / gold).

export const Dot = () => <span className="mt-2.5 h-1 w-1 shrink-0 rotate-45 bg-gold" aria-hidden="true" />

export function BulletList({ items, className = '' }) {
  return (
    <ul className={`space-y-2.5 text-[0.95rem] leading-relaxed text-ink-soft ${className}`}>
      {items.map((b) => (
        <li key={b} className="flex gap-3"><Dot />{b}</li>
      ))}
    </ul>
  )
}

export function CheckList({ items, className = '' }) {
  return (
    <ul className={`space-y-2 text-[0.95rem] text-ink-soft ${className}`}>
      {items.map((b) => (
        <li key={b} className="flex gap-3"><Check size={15} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />{b}</li>
      ))}
    </ul>
  )
}

export function TrustBadges({ items, label = 'Trust indicators', className = '' }) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-3 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2.5 border border-rule bg-paper px-4 py-2 text-[0.7rem] font-medium uppercase tracking-nav text-ink">
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  )
}

// Sponsored banner (image, small-caps title, note and a link).
export function AdBanner({ ad, className = '' }) {
  return (
    <Reveal className={`border border-rule bg-paper ${className}`}>
      <Link to={ad.href} aria-label={ad.title} className="block overflow-hidden bg-cream">
        <img src={ad.image} alt={ad.title} loading="lazy" width="1200" height="300" className="aspect-[4/1] w-full object-cover transition-transform duration-[1800ms] ease-out hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule p-4 sm:px-6">
        <div>
          <p className="text-[0.7rem] font-medium uppercase tracking-eyebrow text-gold-deep">{ad.title}</p>
          <p className="mt-1 text-sm text-ink-mute">{ad.note}</p>
        </div>
        <Link to={ad.href} className="textlink group">
          {ad.label}
          <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  )
}

// A hairline grid of large figures with labels. items: { value, label }
export function StatGrid({ items, cols = 'lg:grid-cols-4', className = '' }) {
  return (
    <div className={`grid border-l border-t border-rule sm:grid-cols-2 ${cols} ${className}`}>
      {items.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.06} className="border-b border-r border-rule p-7 sm:p-8">
          <p className="font-display text-4xl font-semibold text-emerald sm:text-[2.6rem]">{s.value}</p>
          <p className="mt-2 text-[0.72rem] font-medium uppercase tracking-nav text-ink-mute">{s.label}</p>
        </Reveal>
      ))}
    </div>
  )
}

export function TestimonialCards({ items }) {
  return (
    <div className="grid border-l border-t border-rule md:grid-cols-3">
      {items.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.08} className="flex flex-col border-b border-r border-rule bg-paper p-7 sm:p-8">
          <div className="flex gap-1 text-gold" role="img" aria-label={`${t.rating || 5} out of 5`}>
            {Array.from({ length: t.rating || 5 }).map((_, k) => (
              <Star key={k} size={16} className="fill-current" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="mt-5 flex-1 font-display text-[1.15rem] leading-snug text-ink">"{t.content}"</blockquote>
          <div className="mt-6 flex items-center gap-4 border-t border-rule pt-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold font-display text-lg text-gold-deep" aria-hidden="true">{t.name.charAt(0)}</span>
            <div>
              <p className="font-display text-lg text-ink">{t.name}</p>
              <p className="text-sm text-ink-mute">{t.role}, {t.company}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export function TestimonialSection({ numeral, eyebrow, title, intro, items, alt = true }) {
  return (
    <section className={`border-t border-rule py-24 sm:py-32 ${alt ? 'bg-cream' : ''}`}>
      <div className="wrap">
        <SectionHead numeral={numeral} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-14">
          <TestimonialCards items={items} />
        </div>
      </div>
    </section>
  )
}

// A hairline card grid for service-detail blocks: title, description, bullets and an optional image.
export function CardBlock({ block, numeral, eyebrow, alt = false }) {
  const label = block.label || eyebrow
  return (
    <section className={`border-t border-rule py-24 sm:py-28 ${alt ? 'bg-cream' : ''}`}>
      <div className="wrap">
        {block.heading ? (
          <SectionHead numeral={numeral} eyebrow={label} title={block.heading} intro={block.lead} />
        ) : (
          <Reveal><Eyebrow>{label}</Eyebrow></Reveal>
        )}
        <div className={`${block.heading ? 'mt-14' : 'mt-10'} grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-3`}>
          {block.cards.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.06} className="flex flex-col border-b border-r border-rule bg-paper">
              {c.img ? (
                <div className="overflow-hidden bg-cream">
                  <img src={c.img} alt={c.title} loading="lazy" width="800" height="560" className="aspect-[10/7] w-full object-cover transition-transform duration-[1800ms] ease-out hover:scale-[1.03]" />
                </div>
              ) : null}
              <div className="p-7 sm:p-8">
                <h3 className="font-display text-xl leading-snug sm:text-2xl">{c.title}</h3>
                {c.desc ? <p className="mt-3 leading-relaxed text-ink-soft">{c.desc}</p> : null}
                {c.bullets?.length ? <BulletList items={c.bullets} className="mt-5" /> : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
