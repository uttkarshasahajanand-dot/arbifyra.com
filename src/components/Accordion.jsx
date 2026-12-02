import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

// Accessible single-open accordion (button + region), hairline separated.
export default function Accordion({ items, className = '' }) {
  const base = useId().replace(/:/g, '')
  const [open, setOpen] = useState(0)
  return (
    <div className={`border-t border-rule ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${base}-b${i}`
        const panelId = `${base}-p${i}`
        return (
          <div key={item.q} className="border-b border-rule">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-xl leading-snug text-ink transition-colors group-hover:text-emerald sm:text-[1.4rem]">{item.q}</span>
                <span className={`mt-1 grid h-8 w-8 shrink-0 place-items-center border border-rule text-gold-deep transition-all duration-500 group-hover:border-gold ${isOpen ? 'rotate-45 bg-emerald text-paper' : ''}`}>
                  <Plus size={16} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className="collapse-grid" data-open={isOpen} aria-hidden={!isOpen}>
              <div>
                <p className="max-w-3xl pb-7 pr-12 text-[1.02rem] leading-[1.8] text-ink-soft">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
