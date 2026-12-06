import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { NAV, SITE } from '../data'
import { LogoMark, Wordmark } from './Logo'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <div className="topbar">
        <div className="container topbar-in">
          <span>📍 {SITE.addressOneLine}</span>
          <a href={`tel:${SITE.phone}`}>
            <Phone size={14} /> {SITE.phoneDisplay}
          </a>
        </div>
      </div>

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-in">
          <a href="#top" className="brand" onClick={close} aria-label={`${SITE.shortName} home`}>
            <LogoMark height={54} />
            <Wordmark />
          </a>

          <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={close}>{n.label}</a>
            ))}
            <a href="#appointment" className="btn btn-gold nav-cta" onClick={close}>
              Book Appointment
            </a>
          </nav>

          <button
            className="burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>
    </>
  )
}


