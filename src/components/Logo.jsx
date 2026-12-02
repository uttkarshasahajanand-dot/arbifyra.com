// Brand logo: the designer-provided SVG artwork (/image/arbifyra-logo.svg and /image/arbifyra-mark.svg).
// Both files are tightly cropped copies of public/image/Arbifyra.svg; the artwork and colours are untouched.
const LOGO_RATIO = 4807 / 1458

/** The symbol only (square). size = height in px. */
export const LogoMark = ({ size = 40, className = '' }) => (
  <img
    src="/image/arbifyra-mark.svg"
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    className={`block max-w-none ${className}`}
    decoding="async"
  />
)

/**
 * variant 'color' (default): for light backgrounds, the logo is shown as designed.
 * variant 'light': for the dark green footer. The logo has black and green lettering, so it sits on a small
 * white plate instead of being recoloured.
 * size = reference height in px (the logo is drawn size * 1.15 tall; width follows the aspect ratio).
 */
const Logo = ({ variant = 'color', size = 40, className = '' }) => {
  const height = Math.round(size * 1.15)
  const img = (
    <img
      src="/image/arbifyra-logo.svg"
      alt="Arbifyra"
      width={Math.round(height * LOGO_RATIO)}
      height={height}
      className="block w-auto max-w-none"
      style={{ height }}
      decoding="async"
    />
  )
  if (variant === 'light') {
    return <span className={`inline-flex items-center bg-white px-3 py-2 ${className}`}>{img}</span>
  }
  return <span className={`inline-flex items-center ${className}`}>{img}</span>
}

export default Logo
