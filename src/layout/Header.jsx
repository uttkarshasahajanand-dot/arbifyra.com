import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import Logo from '../components/Logo'
import { nav } from '../content/site'
import { services } from '../content/services'

const linkCls = ({ isActive }) =>
  `relative inline-flex h-10 items-center text-[0.72rem] font-medium uppercase tracking-nav transition-colors duration-500 after:absolute after:bottom-1 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-500 ${
    isActive ? 'text-emerald after:w-full' : 'text-ink after:w-0 hover:text-emerald hover:after:w-full'
  }`

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const [dd, setDd] = useState(false) // desktop Services dropdown
  const btnRef = useRef(null)
  const firstLink = useRef(null)
  const ddRef = useRef(null)

  // close drawer and dropdown on route change
  useEffect(() => {
    setOpen(false)
    setDd(false)
  }, [pathname])

  // dropdown: Escape and outside click close it
  useEffect(() => {
    if (!dd) return undefined
    const onKey = (e) => e.key === 'Escape' && setDd(false)
    const onDown = (e) => {
      if (ddRef.current && !ddRef.current.contains(e.target)) setDd(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [dd])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape closes the drawer; lock body scroll while open; manage focus
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstLink.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'border-b border-rule bg-paper' : 'border-b border-transparent bg-transparent'}`}>
      <div className="wrap flex h-[4.5rem] items-center justify-between sm:h-20">
        <Link to="/" aria-label="Arbifyra, home" className="shrink-0">
          <Logo size={38} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-10">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.to}
                ref={ddRef}
                className="relative flex items-center"
                onMouseEnter={() => setDd(true)}
                onMouseLeave={() => setDd(false)}
                onFocus={() => setDd(true)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDd(false)}
              >
                <NavLink to={item.to} end className={linkCls} aria-haspopup="true" aria-expanded={dd} onClick={() => setDd(false)}>
                  <span className="inline-flex items-center gap-1.5">
                    {item.label}
                    <ChevronDown size={12} className={`transition-transform duration-500 ${dd ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </span>
                </NavLink>
                <div className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 transition-all duration-300 ${dd ? 'visible opacity-100' : 'invisible opacity-0'}`}>
                  <ul className="border border-rule bg-paper p-2 shadow-[0_18px_40px_-20px_rgba(20,32,26,0.35)]">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link to={`/service/${s.slug}`} onClick={(e) => { setDd(false); e.currentTarget.blur() }} className="flex items-baseline gap-3 px-4 py-3 text-[0.95rem] text-ink transition-colors hover:bg-cream hover:text-emerald">
                          <span className="w-6 font-display text-gold-deep">{s.numeral}</span>
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkCls}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/quote" className="btn-outline hidden h-10 px-5 py-0 lg:inline-flex">
            Get Quote
          </Link>
          <button
            ref={btnRef}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center border border-rule text-ink transition-colors hover:border-gold lg:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-paper sm:top-20 lg:hidden"
          >
            <nav aria-label="Mobile" className="wrap flex min-h-full flex-col py-8">
              <ul className="divide-y divide-rule border-y border-rule">
                {nav.map((item, i) => (
                  <li key={item.to}>
                    <Link ref={i === 0 ? firstLink : undefined} to={item.to} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4 font-display text-3xl text-ink hover:text-emerald">
                      <span className="w-10 text-lg text-gold-deep">{['i', 'ii', 'iii', 'iv', 'v'][i]}</span>
                      {item.label}
                    </Link>
                    {item.children ? (
                      <ul className="mb-4 ml-14 space-y-1 border-l border-gold/60 pl-5">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link to={`/service/${s.slug}`} onClick={() => setOpen(false)} className="block py-1.5 text-[0.98rem] text-ink-soft hover:text-emerald">{s.title}</Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
              <Link to="/quote" onClick={() => setOpen(false)} className="btn-solid mt-8 self-start">Get Quote</Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
