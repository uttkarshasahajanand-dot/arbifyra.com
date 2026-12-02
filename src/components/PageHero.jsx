import { Eyebrow, Reveal, Rule } from './ui'

// Editorial page header: small-caps eyebrow, large serif title, hairline, intro.
export default function PageHero({ eyebrow, title, intro, children, numeral }) {
  return (
    <header className="pb-14 pt-32 sm:pt-40 lg:pb-20">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal immediate>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.08} as="div" immediate>
              <h1 className="display-xl mt-6">{title}</h1>
            </Reveal>
          </div>
          {numeral ? (
            <p aria-hidden="true" className="hidden self-end text-right font-display text-[8rem] not-italic leading-none text-gold/60 lg:col-span-4 lg:block">{numeral}</p>
          ) : null}
        </div>
        <Rule className="mt-12" gold />
        {intro ? (
          <Reveal delay={0.15} immediate className="mt-10 max-w-3xl">
            <p className="lede">{intro}</p>
          </Reveal>
        ) : null}
        {children}
      </div>
    </header>
  )
}
