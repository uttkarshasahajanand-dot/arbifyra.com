import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const ease = [0.22, 0.61, 0.36, 1]

// Slow fade and gentle rise; static when the visitor prefers reduced motion.
export const Reveal = ({ children, delay = 0, y = 18, className = "", as = "div", immediate = false }) => {
  const reduce = useReducedMotion()
  const Tag = motion[as] || motion.div
  if (reduce) return <Tag className={className}>{children}</Tag>
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      {...(immediate ? { animate: { opacity: 1, y: 0 } } : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 } })}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Tag>
  )
}

// A hairline that draws itself from left to right.
export const Rule = ({ className = '', gold = false }) => {
  const reduce = useReducedMotion()
  return (
    <motion.div
      aria-hidden="true"
      className={`h-px origin-left ${gold ? 'bg-gold' : 'bg-rule'} ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1.4, ease }}
    />
  )
}

export const Eyebrow = ({ children, className = '' }) => <p className={`eyebrow ${className}`}>{children}</p>

// Outlined / solid link button with a quietly sliding arrow.
export const LinkBtn = ({ to, children, variant = 'outline', className = '', arrow = true, ...rest }) => (
  <Link to={to} className={`group btn-${variant} ${className}`} {...rest}>
    {children}
    {arrow ? <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" /> : null}
  </Link>
)

export const TextLink = ({ to, children, className = '' }) => (
  <Link to={to} className={`textlink group ${className}`}>
    {children}
    <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
  </Link>
)

// Section heading with a large numeral in the left column and title on the right.
export const SectionHead = ({ numeral, eyebrow, title, intro, className = '' }) => (
  <div className={`grid gap-6 lg:grid-cols-12 lg:gap-10 ${className}`}>
    <Reveal className="lg:col-span-4">
      {numeral ? (
        <p aria-hidden="true" className="font-display text-[4.5rem] not-italic leading-none text-gold sm:text-[6rem]">{numeral}</p>
      ) : null}
      <Eyebrow className="mt-4">{eyebrow}</Eyebrow>
    </Reveal>
    <Reveal delay={0.1} className="lg:col-span-8">
      <h2 className="display-lg max-w-3xl">{title}</h2>
      {intro ? <p className="lede mt-6 max-w-2xl">{intro}</p> : null}
    </Reveal>
  </div>
)
