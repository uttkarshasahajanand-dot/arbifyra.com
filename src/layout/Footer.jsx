import { Link } from 'react-router-dom'
import { Mail, Clock, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react'
import Logo from '../components/Logo'
import { brand } from '../brand'
import { footerServices } from '../content/site'
import { O } from '../content/original'

const colTitle = 'text-[0.7rem] font-medium uppercase tracking-eyebrow text-gold-light'
const linkCls = 'text-[0.95rem] text-[#cdd8cf] transition-colors hover:text-gold-light'

export default function Footer() {
  return (
    <footer className="on-dark bg-emerald-night text-paper">
      <div className="wrap py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Arbifyra, home" className="inline-block">
              <Logo variant="light" size={40} />
            </Link>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-[#b8c6bb]">{O.footer.blurb}</p>
            <ul className="mt-6 flex gap-3">
              {[['Facebook', Facebook], ['Twitter', Twitter], ['LinkedIn', Linkedin]].map(([n, Ic]) => (
                <li key={n}>
                  <a href="#" aria-label={n} className="grid h-9 w-9 place-items-center border border-white/20 text-[#cdd8cf] transition-colors hover:border-gold-light hover:text-gold-light">
                    <Ic size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={O.footer.servicesTitle} className="lg:col-span-3">
            <h2 className={colTitle}>{O.footer.servicesTitle}</h2>
            <ul className="mt-5 space-y-3">
              {footerServices.map((s) => (
                <li key={s.label}><Link to={s.to} className={linkCls}>{s.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label={O.footer.quickTitle} className="lg:col-span-2">
            <h2 className={colTitle}>{O.footer.quickTitle}</h2>
            <ul className="mt-5 space-y-3">
              {O.footer.quick.map((l) => (
                <li key={l.name}><Link to={l.href} className={linkCls}>{l.name}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={colTitle}>{O.footer.contactTitle}</h2>
            <ul className="mt-5 space-y-3 text-[0.95rem] text-[#cdd8cf]">
              <li className="flex gap-2.5">
                <Mail size={15} className="mt-1 shrink-0 text-gold-light" aria-hidden="true" />
                <a href={`mailto:${O.footer.email}`} className="break-all hover:text-gold-light">{O.footer.email}</a>
              </li>
              <li className="flex gap-2.5">
                <MapPin size={15} className="mt-1 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{O.footer.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Clock size={15} className="mt-1 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{O.footer.hours.map((h) => <span key={h} className="block">{h}</span>)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-8 text-[0.8rem] text-[#9fb0a3] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p>{O.footer.built}</p>
        </div>
      </div>
    </footer>
  )
}
