import { useState } from 'react'
import { ChevronDown, Quote, Check, ArrowRight, Phone, Award } from 'lucide-react'
import { Reveal, SectionHead } from './common'
import { SITE, SERVICES, CATEGORIES, WHY, THERAPY_GROUPS, STEPS, FAQS } from '../data'

/* ---------- Consultation services (overlaps hero) ---------- */
export function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className="svc">
              <span className="svc-icon"><s.icon size={28} /></span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- About / Why us ---------- */
export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead
          eyebrow="Why Vayu Veda"
          title="Ayurveda that treats you, not just your symptoms"
          text="Every person is different. We study your unique constitution, lifestyle and history to understand why the problem began, and guide you toward lasting balance."
        />
        <div className="grid grid-4">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 80} className="card feature">
              <span className="icon-bubble"><w.icon size={26} /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Conditions by category (tabs) ---------- */
export function Conditions() {
  const [active, setActive] = useState(0)
  const cat = CATEGORIES[active]

  return (
    <section id="conditions" className="section tint">
      <div className="container">
        <SectionHead
          eyebrow="What we treat"
          title="Conditions we treat, by category"
          text="Choose a category to see the health problems we help with."
        />

        <Reveal className="cat-wrap">
          <div className="cat-tabs" role="tablist" aria-label="Condition categories">
            {CATEGORIES.map((c, i) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === i}
                className={`cat-tab ${active === i ? 'on' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="cat-ic"><c.icon size={20} /></span>
                <span>{c.title}</span>
              </button>
            ))}
          </div>

          <div className="cat-panel" key={cat.id} role="tabpanel">
            <span className="cat-panel-ic"><cat.icon size={34} /></span>
            <h3>{cat.title}</h3>
            <p className="muted">{cat.blurb}</p>
            <ul className="chips">
              {cat.items.map((it) => (
                <li key={it}><Check size={16} /> {it}</li>
              ))}
            </ul>
            <div className="row-gap">
              <a href="#appointment" className="btn btn-green">
                Book consultation <ArrowRight size={16} />
              </a>
              <a href={`tel:${SITE.phone}`} className="btn btn-outline"><Phone size={16} /> Call us</a>
            </div>
          </div>
        </Reveal>

        <Reveal className="center mt">
          <p className="muted small">
            Don't see your problem listed? Many other conditions can be supported too, so just call us and ask.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Therapies ---------- */
export function Therapies() {
  return (
    <section id="therapies" className="section dark">
      <div className="orb orb-3" aria-hidden="true" />
      <div className="container">
        <SectionHead
          light
          eyebrow="At our centre"
          title="Ayurvedic therapies we offer"
          text="Authentic classical therapies, performed by trained therapists in private therapy rooms and chosen as per your condition."
        />
        <div className="grid grid-4 th-grid">
          {THERAPY_GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 80} className="card glass th-card">
              <span className="icon-bubble gold"><g.icon size={24} /></span>
              <h3>{g.title}</h3>
              <small className="th-sub">{g.sub}</small>
              <ul className="th-list">
                {g.items.map((t) => (
                  <li key={t.n}>
                    <span>{t.n}</span>
                    {t.t && <em>{t.t}</em>}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="center mt">
          <a href="#appointment" className="btn btn-gold btn-lg">Book a therapy session <ArrowRight size={18} /></a>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- How it works ---------- */
export function Steps() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Simple process" title="Your journey to better health" />
        <div className="steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className="step">
              <span className="step-no"><s.icon size={24} /><b>{i + 1}</b></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Doctor ---------- */
export function Doctor() {
  return (
    <section id="doctor" className="section tint">
      <div className="container doctor">
        <Reveal className="doctor-photo">
          <div className="avatar" aria-label={`${SITE.doctor} portrait placeholder`}>
            <span>{SITE.doctor.replace('Dr. ', '').charAt(0)}</span>
          </div>
          <div className="badge-float"><Award size={18} /> Ayurvedic Physician</div>
        </Reveal>

        <Reveal delay={120} className="doctor-text">
          <span className="eyebrow">Meet your doctor</span>
          <h2>{SITE.doctor}</h2>
          <p className="muted">Ayurvedic Physician · {SITE.name}</p>
          <p>
            At {SITE.name}, {SITE.doctor} combines classical Ayurvedic wisdom with a caring,
            patient-first approach. Each consultation is unhurried, so you are heard,
            understood and guided with a plan that is made for you, whether you consult
            by video, by phone, or in person.
          </p>
          <ul className="ticks">
            <li><Check size={18} /> Video &amp; on-call consultations</li>
            <li><Check size={18} /> Nadi Pariksha (pulse) diagnosis &amp; Prakriti assessment</li>
            <li><Check size={18} /> Personalised Ayurvedic medicines &amp; therapies</li>
            <li><Check size={18} /> Diet and lifestyle guidance you can follow</li>
            <li><Check size={18} /> Regular follow-ups and support</li>
          </ul>
          <div className="row-gap">
            <a href="#appointment" className="btn btn-green">Book a Consultation</a>
            <a href={`tel:${SITE.phone}`} className="btn btn-outline"><Phone size={16} /> {SITE.phoneDisplay}</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Quote band ---------- */
export function QuoteBand() {
  return (
    <section className="band">
      <div className="container band-in">
        <Quote size={34} />
        <p>
          “When diet is wrong, medicine is of no use. When diet is correct, medicine is of no need.”
          <small>— Ayurvedic proverb</small>
        </p>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */
export function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="section">
      <div className="container narrow">
        <SectionHead eyebrow="Questions" title="Frequently asked questions" />
        <div className="faq">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} className={`faq-item ${open === i ? 'open' : ''}`}>
              <button
                className="faq-q"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span>{f.q}</span>
                <ChevronDown size={22} />
              </button>
              <div className="faq-a"><div><p>{f.a}</p></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

