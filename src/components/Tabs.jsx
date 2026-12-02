import { useId, useRef, useState } from 'react'

// Keyboard-accessible tabs (arrow keys, Home, End). Items: { numeral, title, text }.
export default function Tabs({ items, onDark = false }) {
  const base = useId().replace(/:/g, '')
  const [active, setActive] = useState(0)
  const refs = useRef([])

  const move = (next) => {
    const i = (next + items.length) % items.length
    setActive(i)
    refs.current[i]?.focus()
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(active + 1) }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(active - 1) }
    else if (e.key === 'Home') { e.preventDefault(); move(0) }
    else if (e.key === 'End') { e.preventDefault(); move(items.length - 1) }
  }

  const line = onDark ? 'border-white/20' : 'border-rule'
  return (
    <div>
      <div role="tablist" aria-label="Our process" onKeyDown={onKey} className={`flex overflow-x-auto border-b ${line}`}>
        {items.map((it, i) => {
          const on = i === active
          return (
            <button
              key={it.title}
              ref={(el) => (refs.current[i] = el)}
              role="tab"
              id={`${base}-t${i}`}
              aria-selected={on}
              aria-controls={`${base}-p${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative flex-1 whitespace-nowrap px-4 py-5 text-left transition-colors duration-500 sm:px-6 ${on ? (onDark ? 'text-paper' : 'text-ink') : onDark ? 'text-white/55 hover:text-white' : 'text-ink-mute hover:text-ink'}`}
            >
              <span className="block font-display text-2xl text-gold">{it.numeral}</span>
              <span className="mt-1 block text-[0.7rem] font-medium uppercase tracking-nav">{it.title}</span>
              <span className={`absolute bottom-[-1px] left-0 h-[2px] bg-gold transition-all duration-700 ${on ? 'w-full' : 'w-0'}`} aria-hidden="true" />
            </button>
          )
        })}
      </div>
      {items.map((it, i) => (
        <div key={it.title} role="tabpanel" id={`${base}-p${i}`} aria-labelledby={`${base}-t${i}`} hidden={i !== active} tabIndex={0} className="py-10">
          {i === active ? (
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
              <h3 className="display-md lg:col-span-5">{it.title}</h3>
              <p className={`lede lg:col-span-7 ${onDark ? '' : ''}`}>{it.text}</p>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  )
}
