import { MapPin, Phone, Mail } from 'lucide-react'
import { Reveal, SectionHead, InstagramIcon, FacebookIcon, WhatsAppIcon } from './common'
import { SITE, NAV } from '../data'
import { FullLogo } from './Logo'

export function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`

  const items = [
    { icon: MapPin, label: 'Visit us', value: SITE.addressLines.join(' '), href: mapLink },
    { icon: Phone, label: 'Call us', value: SITE.phoneDisplay, href: `tel:${SITE.phone}` },
    { icon: Mail, label: 'Email us', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: InstagramIcon, label: 'Instagram', value: SITE.instagramHandle, href: SITE.instagram },
    { icon: FacebookIcon, label: 'Facebook', value: SITE.facebookName, href: SITE.facebook },
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHead eyebrow="Find us" title="Visit Vayu Veda Wellness Centre" text="We are located in Sector-11, Rohini, Delhi. Call ahead to confirm timings." />
        <div className="contact-grid">
          <div className="contact-list">
            {items.map((it, i) => (
              <Reveal key={it.label} delay={i * 60}>
                <a className="contact-item" href={it.href} target={it.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <span className="icon-bubble sm"><it.icon size={22} /></span>
                  <span>
                    <small>{it.label}</small>
                    <b>{it.value}</b>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal delay={100} className="map">
            <iframe
              title="Vayu Veda Wellness Centre location"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <FullLogo height={130} white />
          <p className="foot-text">Natural, personalised Ayurvedic care in Rohini, Delhi.</p>
          <div className="socials">
            <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href={SITE.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={20} /></a>
          </div>
        </div>
        <div>
          <h4>Quick links</h4>
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span>{SITE.addressOneLine}</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p className="disclaimer">
          Information on this website is for general awareness and does not replace professional medical
          advice. Results vary from person to person. Please consult a qualified doctor before starting any treatment.
        </p>
      </div>
    </footer>
  )
}

/* Floating call / WhatsApp buttons + mobile bottom bar */
export function FloatingActions() {
  return (
    <>
      <a
        className="fab fab-wa"
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello, I would like to book a consultation.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon size={28} />
      </a>
      <div className="mobile-bar">
        <a href={`tel:${SITE.phone}`}><Phone size={18} /> Call</a>
        <a href="#appointment" className="gold">Book Appointment</a>
      </div>
    </>
  )
}


