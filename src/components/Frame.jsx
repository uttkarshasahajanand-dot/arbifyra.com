import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// A thinly framed image with a mat, a slow reveal and a small-caps caption.
// If the remote image cannot load, a quiet patterned panel is shown instead.
export default function Frame({ src, alt, caption, label, aspect = 'aspect-[4/5]', className = '', priority = false }) {
  const reduce = useReducedMotion()
  const [failed, setFailed] = useState(false)
  return (
    <figure className={className}>
      <motion.div className="border border-rule bg-paper p-2 sm:p-2.5" initial={reduce ? false : 'hidden'} whileInView="shown" viewport={{ once: true, amount: 0.1 }}>
        <motion.div
          className={`relative overflow-hidden bg-cream ${aspect}`}
          variants={{ hidden: { clipPath: 'inset(0 0 100% 0)' }, shown: { clipPath: 'inset(0 0 0% 0)' } }}
          transition={{ duration: 1.3, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {failed ? (
            <div
              role="img"
              aria-label={alt}
              className="h-full w-full"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(135deg, #E5E7EB 0 1px, transparent 1px 14px), linear-gradient(160deg, #F8FAFC, #E5E7EB)',
              }}
            />
          ) : (
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover transition-transform duration-[1800ms] ease-out hover:scale-[1.03]"
            />
          )}
        </motion.div>
      </motion.div>
      {caption ? (
        <figcaption className="mt-3 flex items-baseline gap-3 text-[0.7rem] uppercase tracking-eyebrow text-ink-mute">
          {label ? <span className="font-display text-sm normal-case tracking-normal text-gold-deep">{label}</span> : null}
          <span>{caption}</span>
        </figcaption>
      ) : null}
    </figure>
  )
}
