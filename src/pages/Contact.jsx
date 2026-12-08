import { useState } from 'react';
import AnimatedHero from '../components/AnimatedHero';
import Reveal from '../components/Reveal';
import { faqs } from '../data/testimonials';
import { quoteDeskHref } from '../lib/quoteDesk';

const initial = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid email is required';
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) next.phone = 'Enter a valid 10-digit mobile number';
    if (form.message.trim().length < 10) next.message = 'Please share at least 10 characters';
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
    setForm(initial);
  }

  return (
    <>
      <AnimatedHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        title="Talk to a move coordinator"
        description="Reach the desk for quotes, tracking help, corporate accounts, or claims follow-up."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container contact-grid">
          <Reveal variant="left">
            <div className="panel contact-card">
              <h2 style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>Movers desk</h2>
              <p>Business hours: Mon–Sat, 9:00 AM – 7:00 PM IST</p>
              <ul className="contact-list">
                <li>
                  <strong>Phone</strong>
                  <a href="tel:18002248800">1800-224-8800</a>
                </li>
                <li>
                  <strong>Email</strong>
                  <a href="mailto:hello@movers.example">hello@movers.example</a>
                </li>
                <li>
                  <strong>HQ</strong>
                  <span>Plot 42, Sector 18, Gurugram, Haryana 122015</span>
                </li>
              </ul>
              <div className="map-placeholder">
                Gurugram HQ · Sector 18 logistics hub
                <br />
                (Map placeholder for demo)
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} variant="right">
            <div className="panel">
              <form className="form-panel" onSubmit={handleSubmit} noValidate>
                {sent && (
                  <div className="form-success" role="status">
                    Message sent. We’ll reply within one business day.
                  </div>
                )}
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      autoComplete="name"
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-phone">Mobile</label>
                    <input
                      id="contact-phone"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                      inputMode="numeric"
                      autoComplete="tel"
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                  <div className="form-field full">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      autoComplete="email"
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                  <div className="form-field full">
                    <label htmlFor="contact-message">How can we help?</label>
                    <textarea
                      id="contact-message"
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      placeholder="Quote help, tracking, corporate onboarding…"
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>
                </div>
                <div style={{ marginTop: '1.1rem' }}>
                  <button type="submit" className="btn btn-primary">
                    Send message
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="faq-glow" aria-hidden="true" />
        <div className="container">
          <Reveal className="faq-intro">
            <div className="eyebrow" style={{ color: 'var(--accent)' }}>
              Clarity desk
            </div>
            <div className="faq-intro-row">
              <h2>
                Questions before you <em>book</em>
              </h2>
              <p>Common questions before booking a Movers move—quotes, cover, tracking, and packing.</p>
            </div>
          </Reveal>

          <div className="faq-shell">
            <div className="faq-list">
              {faqs.map((item, index) => (
                <Reveal key={item.q} delay={index * 55}>
                  <details className="faq-item">
                    <summary>
                      <span className="faq-index">{String(index + 1).padStart(2, '0')}</span>
                      <span className="faq-question">{item.q}</span>
                      <span className="faq-toggle" aria-hidden="true" />
                    </summary>
                    <div className="faq-answer">
                      <p>{item.a}</p>
                    </div>
                  </details>
                </Reveal>
              ))}
            </div>
            <div className="faq-footnote">
              <span>Still deciding?</span>
              <a href="tel:18002248800">Call 1800-224-8800</a>
              <span className="faq-footnote-sep">or</span>
              <a href={quoteDeskHref()}>Get a free quote</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
