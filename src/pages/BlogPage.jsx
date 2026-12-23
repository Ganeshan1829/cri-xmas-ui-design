import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const GUIDES = [
  {
    slug: 'best-ponni-rice-for-daily-meals',
    title: 'Best Ponni Rice for Daily Meals: How to Pick',
    summary:
      'A simple guide to soft, separate-cooking Ponni rice for sambar, rasam, curd rice, and everyday lunch boxes.',
    readTime: '3 min read',
  },
  {
    slug: 'raw-rice-vs-boiled-rice',
    title: 'Raw vs Boiled Rice: Pachai vs Puzhungal Arisi',
    summary:
      'How raw rice (pachai arisi) and parboiled rice (puzhungal arisi) are milled, how each cooks, and which dishes suit each.',
    readTime: '4 min read',
  },
  {
    slug: 'what-is-aged-rice',
    title: 'What Is Aged Rice? Why Aged Ponni Cooks Better',
    summary:
      'Aged rice is stored under controlled conditions before milling so grains cook firmer, fluffier, and more separate.',
    readTime: '3 min read',
  },
  {
    slug: 'how-to-cook-ponni-rice',
    title: 'How to Cook Ponni Rice for Soft, Separate Grains',
    summary:
      'Water-to-rice ratios, soaking tips, and resting time for pressure cooker and open-pot South Indian cooking.',
    readTime: '3 min read',
  },
  {
    slug: 'ponni-vs-sona-masoori',
    title: 'Ponni vs Sona Masoori: Which Suits Your Kitchen?',
    summary:
      'Comparing grain shape, aroma, absorption with sambar and rasam, and everyday family meal preferences.',
    readTime: '4 min read',
  },
  {
    slug: 'ponni-rice-vs-basmati-rice',
    title: 'Ponni Rice vs Basmati Rice',
    summary:
      'Why non-basmati Ponni rice remains the staple for Tamil Nadu daily dining while basmati suits biryanis and pulao.',
    readTime: '3 min read',
  },
];

export default function BlogPage() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="page-shell">
      <div className="page-hero-band">
        <div className="container">
          <h1>Chennai Rice Journal &amp; Guides</h1>
          <p>
            Stories, cooking guides, and rice knowledge from our Erode mill. (Static frontend preview — live CMS posts require the backend API.)
          </p>
        </div>
      </div>

      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '24px' }}>
          {GUIDES.map((post) => (
            <article
              key={post.slug}
              className="xmas-product-card"
              style={{
                background: '#fff',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <div>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--xmas-green)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {post.readTime}
                </span>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', margin: '8px 0 10px', color: 'var(--heading)' }}>
                  {post.title}
                </h2>
                <p style={{ color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.6, margin: 0 }}>{post.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(post)}
                className="btn-outline"
                style={{ cursor: 'pointer', alignSelf: 'flex-start', padding: '8px 16px', fontSize: '0.86rem' }}
              >
                Read Guide Summary
              </button>
            </article>
          ))}
        </div>

        {selected && (
          <div className="xmas-demo-banner" style={{ marginTop: '28px' }}>
            <strong>{selected.title}:</strong> {selected.summary}{' '}
            <Link to="/rice-products" style={{ color: 'var(--xmas-red)', fontWeight: 600, marginLeft: '8px' }}>
              Explore our rice packs →
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
