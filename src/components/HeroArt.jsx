import { useRef } from 'react'
import { Leaf, MapPin, Video, Mic } from 'lucide-react'
import { SITE } from '../data'
import { MARK, MARK_VIEWBOX } from './markPaths'
import { LOGO_GREEN } from './Logo'

/* floating leaves that drift up through the arch */
const PETALS = [
  { l: 8, s: 14, d: 9, t: -1, c: 'g1' },
  { l: 18, s: 10, d: 11, t: -6, c: 'gold' },
  { l: 30, s: 18, d: 10, t: -3, c: 'g2' },
  { l: 42, s: 9, d: 8, t: -7, c: 'white' },
  { l: 54, s: 16, d: 12, t: -2, c: 'g1' },
  { l: 66, s: 11, d: 9, t: -5, c: 'gold' },
  { l: 76, s: 15, d: 11, t: -8, c: 'g2' },
  { l: 86, s: 10, d: 10, t: -4, c: 'white' },
  { l: 92, s: 13, d: 8, t: -9, c: 'g1' },
]

/* twinkling sparkles around the arch */
const SPARKS = [
  { x: '4%', y: '10%', s: 18, d: 3.2, t: 0 },
  { x: '92%', y: '30%', s: 14, d: 4, t: -1.2 },
  { x: '-2%', y: '48%', s: 12, d: 3.6, t: -2 },
  { x: '88%', y: '72%', s: 16, d: 4.4, t: -0.6 },
  { x: '12%', y: '90%', s: 12, d: 3.8, t: -1.8 },
  { x: '52%', y: '-3%', s: 14, d: 4.2, t: -2.6 },
]

/* The original leaf-V mark, split into three living pieces */
function LiveMark() {
  const parts = [
    { key: 'leaf', d: MARK.leaf.d },
    { key: 'left', d: MARK.left.d },
    { key: 'right', d: MARK.right.d },
  ]
  return (
    <svg className="live-mark" viewBox={MARK_VIEWBOX} aria-hidden="true">
      <defs>
        <clipPath id="live-clip">
          {parts.map((p) => <path key={p.key} d={p.d} />)}
        </clipPath>
        <linearGradient id="shine-g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {parts.map((p) => (
        <g key={p.key} className={`m-in m-${p.key}-in`}>
          <g className={`m-sway m-${p.key}-sway`}>
            <path d={p.d} fill={LOGO_GREEN} fillRule="evenodd" />
          </g>
        </g>
      ))}

      {/* light sweeping across the logo */}
      <g clipPath="url(#live-clip)">
        <g transform="skewX(-16)">
          <rect className="shine" x="-90" y="-20" width="60" height="480" fill="url(#shine-g)" />
        </g>
      </g>
    </svg>
  )
}

/* Arch with the live logo on a golden sun, floating info cards, petals, sparkles. Tilts with the cursor. */
export default function HeroArt() {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)))
    const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)))
    el.style.setProperty('--ry', `${(nx * 9).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-ny * 7).toFixed(2)}deg`)
    el.style.setProperty('--mx', nx.toFixed(3))
    el.style.setProperty('--my', ny.toFixed(3))
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    ;['--ry', '--rx', '--mx', '--my'].forEach((k) => el.style.removeProperty(k))
  }

  return (
    <div className="hero-visual" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="spark"
          style={{ left: s.x, top: s.y, width: s.s, height: s.s, animationDuration: `${s.d}s`, animationDelay: `${s.t}s` }}
        />
      ))}

      <div className="arch">
        <div className="arch-sun" />
        <span className="ripple r1" />
        <span className="ripple r2" />
        <span className="ripple r3" />
        <div className="arch-ring" />

        {PETALS.map((p, i) => (
          <i
            key={i}
            className={`petal ${p.c}`}
            style={{ left: `${p.l}%`, width: p.s, height: p.s, animationDuration: `${p.d}s`, animationDelay: `${p.t}s` }}
          />
        ))}

        <div className="arch-mark">
          <LiveMark />
        </div>
      </div>

      <div className="vcard">
        <div className="vcard-top">
          <span className="vavatar">{SITE.doctor.replace('Dr. ', '').charAt(0)}</span>
          <div>
            <b>{SITE.doctor}</b>
            <small><i className="live" /> Video consultation</small>
          </div>
        </div>
        <div className="vcard-actions">
          <span className="vbtn green"><Video size={16} /></span>
          <span className="vbtn"><Mic size={16} /></span>
          <span className="vbtn red">Join</span>
        </div>
      </div>

      <div className="chip chip-a"><Leaf size={16} /> Natural Ayurvedic healing</div>
      <div className="chip chip-b"><MapPin size={16} /> Sector-11, Rohini</div>
    </div>
  )
}
