import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';

export default function BulkOrderPage() {
  const [form, setForm] = useState({
    business: '',
    contactName: '',
    phone: '',
    city: '',
    variety: PRODUCTS[0].name,
    quantity: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.business.trim()) next.business = 'Please enter your business or institution name.';
    if (!form.contactName.trim()) next.contactName = 'Please enter a contact person.';
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number.';
    if (!form.city.trim()) next.city = 'Please enter your city / state.';
    if (!form.quantity.trim()) next.quantity = 'Please specify estimated quantity (e.g. 500 kg / 2 tonnes).';
    setErrors(next);
    setSubmitted(Object.keys(next).length === 0);
  };

  return (
    <main className="page-shell">
      <div className="page-hero-band">
        <div className="container">
          <h1>Bulk &amp; Distributor Enquiry</h1>
          <p>
            Wholesale supply for distributors, retailers, hotels, restaurants, and institutional buyers from our Erode mill.
          </p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '720px' }}>
        <div className="xmas-form-card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="xmas-field">
              <label htmlFor="bulk-biz">Business / Store / Institution Name</label>
              <input
                id="bulk-biz"
                type="text"
                value={form.business}
                onChange={(e) => setForm({ ...form, business: e.target.value })}
                placeholder="Company or store name"
              />
              {errors.business && <span className="xmas-error">{errors.business}</span>}
            </div>

            <div className="xmas-field">
              <label htmlFor="bulk-name">Contact Person</label>
              <input
                id="bulk-name"
                type="text"
                value={form.contactName}
                onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                placeholder="Your name"
              />
              {errors.contactName && <span className="xmas-error">{errors.contactName}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
              <div className="xmas-field">
                <label htmlFor="bulk-phone">Phone / WhatsApp</label>
                <input
                  id="bulk-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <span className="xmas-error">{errors.phone}</span>}
              </div>

              <div className="xmas-field">
                <label htmlFor="bulk-city">City &amp; State</label>
                <input
                  id="bulk-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Erode, Tamil Nadu"
                />
                {errors.city && <span className="xmas-error">{errors.city}</span>}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
              <div className="xmas-field">
                <label htmlFor="bulk-var">Preferred Rice Variety</label>
                <select
                  id="bulk-var"
                  value={form.variety}
                  onChange={(e) => setForm({ ...form, variety: e.target.value })}
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} ({p.tag})
                    </option>
                  ))}
                </select>
              </div>

              <div className="xmas-field">
                <label htmlFor="bulk-qty">Estimated Quantity</label>
                <input
                  id="bulk-qty"
                  type="text"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  placeholder="e.g. 20 bags of 26 kg"
                />
                {errors.quantity && <span className="xmas-error">{errors.quantity}</span>}
              </div>
            </div>

            <button type="submit" className="btn-maroon" style={{ border: 'none', cursor: 'pointer' }}>
              Submit Bulk Enquiry
            </button>

            {submitted && <div className="xmas-demo-banner">Demo only, nothing was sent</div>}
          </form>
        </div>
      </div>
    </main>
  );
}
