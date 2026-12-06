import { useState } from 'react'
import { Send, Phone, Clock, ShieldCheck, Video, PhoneCall, MapPin } from 'lucide-react'
import { Reveal } from './common'
import { SITE, CATEGORIES } from '../data'

const MODES = [
  { id: 'Video call consultation', label: 'Video Call', icon: Video },
  { id: 'On-call consultation', label: 'Phone Call', icon: PhoneCall },
  { id: 'Visit the centre', label: 'Visit Centre', icon: MapPin },
]

const initial = { name: '', phone: '', mode: MODES[0].id, concern: '', date: '', message: '' }

export default function Appointment() {
  const [f, setF] = useState(initial)
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Please enter your name'
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, '')))
      er.phone = 'Enter a valid 10-digit mobile number'
    setErr(er)
    if (Object.keys(er).length) return

    const text = [
      `Hello ${SITE.name}, I would like to book an appointment.`,
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Consultation type: ${f.mode}`,
      f.concern && `Concern: ${f.concern}`,
      f.date && `Preferred date: ${f.date}`,
      f.message && `Message: ${f.message}`,
    ].filter(Boolean).join('\n')

    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setSent(true)
    setF(initial)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <section id="appointment" className="section appt">
      <div className="orb orb-3" aria-hidden="true" />
      <div className="container appt-grid">
        <Reveal className="appt-copy">
          <span className="eyebrow gold">Book now</span>
          <h2>Take the first step towards balance</h2>
          <p>
            Choose video call, phone call or a visit to our centre. Share your details and we
            will confirm your appointment on WhatsApp / phone. It only takes a minute.
          </p>
          <ul className="appt-points">
            <li><ShieldCheck size={20} /> Your details stay private</li>
            <li><Clock size={20} /> Quick confirmation of your slot</li>
            <li><Phone size={20} /> Or call directly: <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a></li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form className="card form" onSubmit={submit} noValidate>
            <h3>Request an appointment</h3>

            <div className="modes" role="radiogroup" aria-label="Consultation type">
              {MODES.map((m) => (
                <button
                  type="button"
                  key={m.id}
                  role="radio"
                  aria-checked={f.mode === m.id}
                  className={`mode ${f.mode === m.id ? 'on' : ''}`}
                  onClick={() => setF((p) => ({ ...p, mode: m.id }))}
                >
                  <m.icon size={20} />
                  {m.label}
                </button>
              ))}
            </div>

            <label>
              Full name *
              <input value={f.name} onChange={set('name')} placeholder="Your name" autoComplete="name" />
              {err.name && <em>{err.name}</em>}
            </label>

            <label>
              Mobile number *
              <input
                value={f.phone}
                onChange={set('phone')}
                placeholder="10-digit mobile number"
                inputMode="tel"
                autoComplete="tel"
              />
              {err.phone && <em>{err.phone}</em>}
            </label>

            <div className="two">
              <label>
                Health concern
                <select value={f.concern} onChange={set('concern')}>
                  <option value="">Select (optional)</option>
                  {CATEGORIES.map((c) => (
                    <optgroup key={c.id} label={c.title}>
                      {c.items.map((it) => <option key={it}>{it}</option>)}
                    </optgroup>
                  ))}
                  <option>General consultation</option>
                  <option>Therapy session</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Preferred date
                <input type="date" min={today} value={f.date} onChange={set('date')} />
              </label>
            </div>

            <label>
              Message
              <textarea rows="3" value={f.message} onChange={set('message')} placeholder="Tell us briefly about your problem (optional)" />
            </label>

            <button className="btn btn-gold btn-lg block" type="submit">
              <Send size={18} /> Send on WhatsApp
            </button>
            {sent && <p className="ok">Thank you! WhatsApp has opened with your request. We’ll get back to you shortly.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
