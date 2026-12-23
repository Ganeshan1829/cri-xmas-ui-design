import React, { useState } from 'react';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [checked, setChecked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!orderId.trim() || !phone.trim()) {
      setError('Please enter both your Order ID and Phone Number.');
      setChecked(false);
      return;
    }
    setError('');
    setChecked(true);
  };

  return (
    <main className="page-shell">
      <div className="page-hero-band">
        <div className="container">
          <h1>Track Your Order</h1>
          <p>Enter your order reference and phone number to check dispatch status.</p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '580px' }}>
        <div className="xmas-form-card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="xmas-field">
              <label htmlFor="track-id">Order ID</label>
              <input
                id="track-id"
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. CRI-10482"
              />
            </div>

            <div className="xmas-field">
              <label htmlFor="track-phone">Registered Phone Number</label>
              <input
                id="track-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 70666 46667"
              />
            </div>

            {error && <p className="xmas-error">{error}</p>}

            <button type="submit" className="btn-maroon" style={{ border: 'none', cursor: 'pointer' }}>
              Check Order Status
            </button>

            {checked && (
              <div className="xmas-demo-banner">
                Demo only, nothing was sent — live order tracking requires the Chennai Rice backend. For real order updates, WhatsApp us at +91 70666 46667.
              </div>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}
