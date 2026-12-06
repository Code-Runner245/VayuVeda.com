import { MARK, MARK_VIEWBOX } from './markPaths'

/* Brand assets: crisp vector re-creation of the clinic's ORIGINAL logo.
   Vector files also live in /public (logo-full.svg, logo-full-white.svg, logo-mark.svg ...). */

const asset = (name) => `${import.meta.env.BASE_URL}${name}`
export const LOGO_GREEN = '#296b2a'
const RATIO = 282 / 432

/* Leaf "V" mark (inline SVG, always sharp) */
export function LogoMark({ height = 52, color = LOGO_GREEN, className = '' }) {
  return (
    <svg
      className={`logo-mark ${className}`}
      viewBox={MARK_VIEWBOX}
      width={Math.round(height * RATIO)}
      height={height}
      aria-hidden="true"
    >
      <g fill={color} fillRule="evenodd">
        <path d={MARK.leaf.d} />
        <path d={MARK.left.d} />
        <path d={MARK.right.d} />
      </g>
    </svg>
  )
}

/* Full logo (mark + "Vayu Veda" + "WELLNESS CENTRE") as a vector image */
export function FullLogo({ height = 120, white = false, className = '' }) {
  return (
    <img
      className={`logo-full ${className}`}
      src={asset(white ? 'logo-full-white.svg' : 'logo-full.svg')}
      alt="Vayu Veda Wellness Centre"
      style={{ height, width: 'auto' }}
    />
  )
}

/* Wordmark in the style of the original logo (live text) */
export function Wordmark() {
  return (
    <span className="brand-text">
      <strong>Vayu Veda</strong>
      <small>Wellness Centre</small>
    </span>
  )
}
