import { Video, PhoneCall, Pill, Leaf, ArrowRight, Phone } from 'lucide-react'
import HeroArt from './HeroArt'
import { WhatsAppIcon } from './common'
import { SITE, MARQUEE } from '../data'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill"><Leaf size={14} /> {SITE.tagline} · Rohini, Delhi</span>
          <h1>
            Ayurvedic care,<br />
            <em>now one call away.</em>
          </h1>
          <p className="lead">
            Consult {SITE.doctor} by <b>video call</b> or <b>phone</b>, or visit us at {SITE.name}.
            Get the right Ayurvedic medicines, therapies and diet plan for lasting relief.
          </p>

          <div className="hero-cta">
            <a href="#appointment" className="btn btn-gold btn-lg">
              Book Appointment <ArrowRight size={18} />
            </a>
            <a href={`tel:${SITE.phone}`} className="btn btn-ghost btn-lg">
              <Phone size={18} /> Call Now
            </a>
          </div>

          <a
            className="hero-wa"
            href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Vayu Veda Wellness Centre, I would like to book a consultation.')}`}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={18} /> Prefer WhatsApp? Chat with us
          </a>

          <ul className="hero-points">
            <li><Video size={18} /> Video consultation</li>
            <li><PhoneCall size={18} /> On-call consultation</li>
            <li><Pill size={18} /> All Ayurvedic medicines</li>
          </ul>
        </div>

        <HeroArt />
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}><i>✦</i> {m}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

