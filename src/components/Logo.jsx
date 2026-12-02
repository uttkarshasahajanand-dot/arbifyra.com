import { brand } from '../brand'

// Mark: an arch (a doorway, a market arcade) holding a serif "A" whose crossbar is a gold
// spread line, crowned by a small gold diamond.
// 'color' variant is for light backgrounds, 'light' variant for dark backgrounds.
export const LogoMark = ({ size = 40, variant = 'color', className = '' }) => {
  const light = variant === 'light'
  const fill = light ? '#FFFFFF' : '#145743'
  const letter = light ? '#103D30' : '#FFFFFF'
  const gold = light ? '#A9823B' : '#e3c57e'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 44V22C6 11.5 14 4 24 4s18 7.5 18 18v22z" fill={fill} />
      <path d="M15 37L24 13l9 24" stroke={letter} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.5 29h11" stroke={gold} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 5.8l1.9 2.4-1.9 2.4-1.9-2.4z" fill={gold} />
    </svg>
  )
}

const Logo = ({ variant = 'color', size = 40, className = '' }) => {
  const light = variant === 'light'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={size} variant={variant} />
      <span
        className={`uppercase leading-none ${light ? 'text-paper' : 'text-ink'}`}
        style={{
          fontSize: size * 0.4,
          fontFamily: "'Fraunces', Georgia, serif", // the wordmark keeps its own typeface
          fontWeight: 500,
          letterSpacing: '0.24em',
        }}
      >
        <span className="sr-only">{brand.name}</span>
        <span aria-hidden="true">
          Arbi
          <span style={{ color: light ? '#e3c57e' : '#85651d', fontStyle: 'italic', letterSpacing: '0.2em' }}>fyra</span>
        </span>
      </span>
    </span>
  )
}

export default Logo
