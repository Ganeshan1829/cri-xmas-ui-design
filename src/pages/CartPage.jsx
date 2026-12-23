import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart, clearCart } = useStore();
  const [demoNotice, setDemoNotice] = useState(false);

  const totalKg = cart.reduce((sum, item) => sum + item.kg * item.qty, 0);

  return (
    <main className="page-shell">
      <div className="page-hero-band">
        <div className="container">
          <h1>Your Cart</h1>
          <p>Review your selected Chennai Rice packs. Saved automatically in localStorage.</p>
        </div>
      </div>

      <div className="container">
        {cart.length === 0 ? (
          <div className="xmas-form-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <h2 style={{ fontFamily: 'var(--serif)', marginTop: 0 }}>Your cart is empty</h2>
            <p style={{ color: 'var(--muted)' }}>Explore our Ponni and Idli rice packs to add items to your cart.</p>
            <Link to="/rice-products" className="btn-maroon" style={{ marginTop: '12px', display: 'inline-flex' }}>
              Shop Chennai Rice
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '16px' }}>
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.kg}`}
                  className="xmas-form-card"
                  style={{ display: 'flex', gap: '16px', alignItems: 'center', padding: '16px' }}
                >
                  <img src={item.image} alt={item.name} style={{ width: '68px', height: '90px', objectFit: 'contain' }} />
                  <div style={{ flex: 1 }}>
                    <Link to={`/products/${item.slug}`} style={{ fontFamily: 'var(--serif)', fontSize: '1.15rem', color: 'var(--heading)', textDecoration: 'none', fontWeight: 600 }}>
                      {item.name}
                    </Link>
                    <p style={{ margin: '4px 0 8px', fontSize: '0.88rem', color: 'var(--muted)' }}>
                      Pack Size: {item.kg} kg
                    </p>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, item.kg, item.qty - 1)}
                        aria-label="Decrease quantity"
                        style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #d5c8b4', background: '#faf5e9', cursor: 'pointer' }}
                      >
                        −
                      </button>
                      <strong>{item.qty}</strong>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, item.kg, item.qty + 1)}
                        aria-label="Increase quantity"
                        style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #d5c8b4', background: '#faf5e9', cursor: 'pointer' }}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.kg)}
                        style={{ marginLeft: 'auto', border: 'none', background: 'transparent', color: '#9e1b29', cursor: 'pointer', fontSize: '0.85rem' }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="xmas-form-card">
              <h2 style={{ fontFamily: 'var(--serif)', marginTop: 0, color: 'var(--heading)' }}>Order Summary</h2>
              <p style={{ display: 'flex', justifyContent: 'space-between', margin: '12px 0' }}>
                <span>Total Bags</span>
                <strong>{cart.reduce((s, i) => s + i.qty, 0)}</strong>
              </p>
              <p style={{ display: 'flex', justifyContent: 'space-between', margin: '12px 0' }}>
                <span>Total Weight</span>
                <strong>{totalKg} kg</strong>
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                Frontend-only Christmas edition: no live pricing or payment processing.
              </p>
              <div style={{ display: 'grid', gap: '10px', marginTop: '18px' }}>
                <button
                  type="button"
                  onClick={() => setDemoNotice(true)}
                  className="btn-maroon"
                  style={{ border: 'none', cursor: 'pointer', justifyContent: 'center' }}
                >
                  Request Demo Order
                </button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="btn-outline"
                  style={{ cursor: 'pointer', justifyContent: 'center' }}
                >
                  Clear Cart
                </button>
              </div>
              {demoNotice && <div className="xmas-demo-banner">Demo only, nothing was sent</div>}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
