import React from 'react';
import { Link } from 'react-router-dom';
import { LIVE_ORIGIN } from '../data/products';

export default function AboutPage() {
  return (
    <main className="page-shell">
      <div className="page-hero-band">
        <div className="container">
          <h1>Our Legacy. Our Evolution. Our Future.</h1>
          <p>
            From the trading streets of Salem in the 1950s to the forefront of India’s non-basmati rice milling industry in Erode, Tamil Nadu.
          </p>
        </div>
      </div>

      <div className="container" style={{ display: 'grid', gap: '48px' }}>
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '32px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.9rem', color: 'var(--heading)', marginBottom: '14px' }}>
              Over 75 Years of Milling Expertise
            </h2>
            <p style={{ lineHeight: 1.75, color: 'var(--ink)' }}>
              Founded by M. S. Tamilselvan, Chennai Rice Industries carries forward a family rice business rooted in Salem since the 1950s (milling since 1956), with the fifth generation now leading operations.
            </p>
            <p style={{ lineHeight: 1.75, color: 'var(--ink)' }}>
              Chennai Rice Industries India Private Limited (established 2013) operates our automated rice milling facility at Nasiyanur, Erode, Tamil Nadu — producing Ponni rice, Idli rice, and everyday South Indian rice for homes and trade partners across India.
            </p>
          </div>
          <img
            src={`${LIVE_ORIGIN}/assets/about/plant-illustration.jpg`}
            alt="Illustration of the Chennai Rice silo farm and mill"
            style={{ width: '100%', borderRadius: '16px', border: '1px solid rgba(201, 162, 74, 0.45)' }}
          />
        </section>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            background: '#fff',
            padding: '28px',
            borderRadius: '16px',
            border: '1px solid rgba(201, 162, 74, 0.45)',
            textAlign: 'center',
          }}
        >
          <div>
            <strong style={{ fontFamily: 'var(--serif)', fontSize: '2rem', color: 'var(--xmas-red)' }}>1950s</strong>
            <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>Family Heritage in Rice</p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--serif)', fontSize: '2rem', color: 'var(--xmas-red)' }}>2,44,000</strong>
            <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>Tonnes / Year (MTPA) Capacity</p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--serif)', fontSize: '2rem', color: 'var(--xmas-red)' }}>61,500 MT</strong>
            <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>Paddy Storage in 31 Silos</p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--serif)', fontSize: '2rem', color: 'var(--xmas-red)' }}>1,000+</strong>
            <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>Strong Workforce</p>
          </div>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '32px', alignItems: 'center' }}>
          <img
            src={`${LIVE_ORIGIN}/assets/about/team-silhouette.webp`}
            alt="Chennai Rice Industries workforce standing together in a paddy field"
            style={{ width: '100%', borderRadius: '16px' }}
          />
          <div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', color: 'var(--heading)', marginBottom: '12px' }}>
              People Behind Every Grain
            </h2>
            <p style={{ lineHeight: 1.75, color: 'var(--ink)' }}>
              Behind every tonne processed, every shipment delivered, and every market served is a team of 1,000+ people working across procurement, production, quality control, logistics, sales, operations, administration, and marketing.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
              <Link to="/infrastructure" className="btn-maroon">
                Explore Infrastructure
              </Link>
              <Link to="/rice-products" className="btn-outline">
                View Our Rice
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
