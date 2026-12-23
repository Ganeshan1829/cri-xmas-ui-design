import React, { useState } from 'react';
import { FOOTER_DATA } from '../data/homeData';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number.';
    if (form.message.trim().length < 5) next.message = 'Please enter a brief message.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <main className="page-shell">
      <div className="page-hero-band">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Reach our Erode rice mill team for product enquiries, retail support, or wholesale partnerships.</p>
        </div>
      </div>

      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        <div className="xmas-form-card">
          <h2 style={{ fontFamily: 'var(--serif)', marginTop: 0, color: 'var(--heading)' }}>Send a Message</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="xmas-field">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
              {errors.name && <span className="xmas-error">{errors.name}</span>}
            </div>

            <div className="xmas-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
              {errors.email && <span className="xmas-error">{errors.email}</span>}
            </div>

            <div className="xmas-field">
              <label htmlFor="contact-phone">Phone / WhatsApp</label>
              <input
                id="contact-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
              />
              {errors.phone && <span className="xmas-error">{errors.phone}</span>}
            </div>

            <div className="xmas-field">
              <label htmlFor="contact-msg">Message</label>
              <textarea
                id="contact-msg"
                rows="4"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help?"
              />
              {errors.message && <span className="xmas-error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn-maroon" style={{ border: 'none', cursor: 'pointer' }}>
              Send Message
            </button>

            {submitted && <div className="xmas-demo-banner">Demo only, nothing was sent</div>}
          </form>
        </div>

        <div className="xmas-form-card" style={{ display: 'grid', gap: '16px', alignContent: 'start' }}>
          <h2 style={{ fontFamily: 'var(--serif)', margin: 0, color: 'var(--heading)' }}>Erode Facility &amp; Office</h2>
          <p style={{ margin: 0, fontWeight: 600, color: 'var(--heading)' }}>{FOOTER_DATA.company}</p>
          <p style={{ margin: 0, color: 'var(--ink)', lineHeight: 1.65 }}>{FOOTER_DATA.address.join(' ')}</p>
          <p style={{ margin: 0 }}>
            <strong>Phone:</strong>{' '}
            <a href={`tel:${FOOTER_DATA.phone.replace(/\s/g, '')}`} style={{ color: 'var(--xmas-red)' }}>
              {FOOTER_DATA.phone}
            </a>
          </p>
          <p style={{ margin: 0 }}>
            <strong>Email:</strong>{' '}
            <a href={`mailto:${FOOTER_DATA.email}`} style={{ color: 'var(--xmas-red)' }}>
              {FOOTER_DATA.email}
            </a>
          </p>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>
            FSSAI Lic. No. {FOOTER_DATA.fssai} · GSTIN {FOOTER_DATA.gstin}
          </p>
          <iframe
            title="Chennai Rice Industries on Google Maps"
            src="https://maps.google.com/maps?q=Chennai%20Rice%20Industries%2C%20Nasiyanur%2C%20Erode%2C%20Tamil%20Nadu%20638102&z=14&output=embed"
            loading="lazy"
            style={{ width: '100%', height: '220px', border: 0, borderRadius: '12px' }}
          />
        </div>
      </div>
    </main>
  );
}
