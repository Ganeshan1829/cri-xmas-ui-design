import React from 'react';
import { Link } from 'react-router-dom';
import { LIVE_ORIGIN } from '../data/products';

const MILLING_STAGES = [
  {
    step: '01',
    title: 'Raw Paddy Intake',
    desc: 'Paddy arrives from monitored storage and enters the automated processing line.',
    img: `${LIVE_ORIGIN}/assets/infrastructure/process-raw-paddy.jpg`,
  },
  {
    step: '02',
    title: 'Pre-Cleaning',
    desc: 'Coarse impurities and foreign matter are removed before milling begins.',
    img: `${LIVE_ORIGIN}/assets/infrastructure/process-pre-cleaning.jpg`,
  },
  {
    step: '03',
    title: 'Destoning',
    desc: 'Stones and dense debris are separated out from the grain stream.',
    img: `${LIVE_ORIGIN}/assets/infrastructure/process-destoning.jpg`,
  },
  {
    step: '04',
    title: 'Husking',
    desc: 'The husk is removed from the paddy to reveal brown rice.',
    img: `${LIVE_ORIGIN}/assets/infrastructure/process-husking.jpg`,
  },
  {
    step: '05',
    title: 'Paddy Separation',
    desc: 'Unhusked paddy is separated and routed back for clean milling.',
    img: `${LIVE_ORIGIN}/assets/infrastructure/process-separation.jpg`,
  },
  {
    step: '06',
    title: 'Whitening & Polishing',
    desc: 'Precision milling without artificial polish, preserving natural grain integrity.',
    img: `${LIVE_ORIGIN}/assets/infrastructure/process-whitening.jpg`,
  },
  {
    step: '07',
    title: 'Length & Thickness Grading',
    desc: 'Grains are graded for uniform size so every batch cooks consistently.',
    img: `${LIVE_ORIGIN}/assets/infrastructure/process-grading.jpg`,
  },
  {
    step: '08',
    title: 'Colour Sorting',
    desc: 'Optical colour sorters remove discoloured or defective grains.',
    img: `${LIVE_ORIGIN}/assets/infrastructure/process-colour-sorting.jpg`,
  },
  {
    step: '09',
    title: 'Quality Check',
    desc: 'Moisture, purity, and cooking quality are verified before dispatch.',
    img: `${LIVE_ORIGIN}/assets/infrastructure/process-quality-check.jpg`,
  },
  {
    step: '10',
    title: 'Automated Packaging',
    desc: 'Sealed cleanly in 5 kg, 10 kg, 25 kg, and 26 kg packs at our Erode plant.',
    img: `${LIVE_ORIGIN}/assets/infrastructure/process-packaging.jpg`,
  },
];

export default function InfrastructurePage() {
  return (
    <main className="page-shell">
      <div className="page-hero-band">
        <div className="container">
          <h1>Erode Milling Infrastructure</h1>
          <p>
            61,500 MT of paddy storage across 31 silos and a 10-stage automated milling line with 2,44,000 MTPA capacity.
          </p>
        </div>
      </div>

      <div className="container" style={{ display: 'grid', gap: '48px' }}>
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          <img
            src={`${LIVE_ORIGIN}/assets/infrastructure/facility-aerial.webp`}
            alt="Chennai Rice Industries Erode facility aerial view"
            style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '16px' }}
          />
          <img
            src={`${LIVE_ORIGIN}/assets/infrastructure/silo-aerial.jpg`}
            alt="31 paddy storage silos at Erode facility"
            style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '16px' }}
          />
        </section>

        <section>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.9rem', color: 'var(--heading)', marginBottom: '24px' }}>
            10-Stage Automated Milling Process
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
            {MILLING_STAGES.map((stage) => (
              <article
                key={stage.step}
                className="xmas-product-card"
                style={{ background: '#fff', borderRadius: '14px', overflow: 'hidden' }}
              >
                <img
                  src={stage.img}
                  alt={stage.title}
                  loading="lazy"
                  style={{ width: '100%', height: '160px', objectFit: 'cover' }}
                />
                <div style={{ padding: '16px' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--xmas-gold)' }}>
                    STAGE {stage.step}
                  </span>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.15rem', margin: '4px 0 8px', color: 'var(--heading)' }}>
                    {stage.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.55 }}>{stage.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div style={{ textAlign: 'center' }}>
          <Link to="/bulk-order" className="btn-maroon">
            Enquire for Bulk &amp; Institutional Supply
          </Link>
        </div>
      </div>
    </main>
  );
}
