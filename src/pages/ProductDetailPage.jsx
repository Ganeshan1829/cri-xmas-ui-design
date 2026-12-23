import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findProductBySlug, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = findProductBySlug(slug);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [selectedKg, setSelectedKg] = useState(product ? product.packKg : 5);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedKg(product.packSizes[0] || product.packKg);
      setQty(1);
      setAdded(false);
    }
  }, [product]);

  if (!product) {
    return (
      <main className="page-shell">
        <div className="container" style={{ textAlign: 'center', padding: '60px 16px' }}>
          <h1 style={{ fontFamily: 'var(--serif)' }}>Product Not Found</h1>
          <p style={{ color: 'var(--muted)' }}>We couldn’t find that rice variety.</p>
          <Link to="/rice-products" className="btn-maroon" style={{ marginTop: '16px', display: 'inline-flex' }}>
            Browse All Products
          </Link>
        </div>
      </main>
    );
  }

  const saved = isWishlisted(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product, selectedKg, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <main className="page-shell">
      <div className="container">
        <nav aria-label="Breadcrumb" style={{ marginBottom: '24px', fontSize: '0.9rem', color: 'var(--muted)' }}>
          <Link to="/" style={{ color: 'var(--muted)' }}>Home</Link> /{' '}
          <Link to="/rice-products" style={{ color: 'var(--muted)' }}>Products</Link> /{' '}
          <strong style={{ color: 'var(--heading)' }}>{product.name}</strong>
        </nav>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            alignItems: 'center',
            background: '#fff',
            borderRadius: '20px',
            padding: '32px',
            border: '1px solid rgba(201, 162, 74, 0.45)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', padding: '16px', background: '#faf5e9', borderRadius: '14px' }}>
            <img
              src={product.image}
              alt={product.alt}
              style={{ maxHeight: '420px', width: 'auto', objectFit: 'contain' }}
            />
          </div>

          <div>
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.78rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--xmas-green)',
                background: '#eef6f2',
                padding: '5px 12px',
                borderRadius: '999px',
                marginBottom: '12px',
              }}
            >
              {product.tag}
            </span>

            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', margin: '0 0 12px', color: 'var(--heading)' }}>
              {product.name}
            </h1>
            <p style={{ fontSize: '1.02rem', lineHeight: 1.7, color: 'var(--ink)', margin: '0 0 20px' }}>
              {product.description}
            </p>

            <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '8px 20px', margin: '0 0 24px', fontSize: '0.94rem' }}>
              <dt style={{ color: 'var(--muted)', fontWeight: 600 }}>Rice Type</dt>
              <dd style={{ margin: 0, color: 'var(--heading)' }}>{product.riceType}</dd>
              <dt style={{ color: 'var(--muted)', fontWeight: 600 }}>Ideal For</dt>
              <dd style={{ margin: 0, color: 'var(--heading)' }}>{product.idealFor}</dd>
              <dt style={{ color: 'var(--muted)', fontWeight: 600 }}>Pricing</dt>
              <dd style={{ margin: 0, color: 'var(--muted)' }}>
                TODO: Live store pricing not bundled in static frontend demo — enquire via Bulk Order or WhatsApp (+91 70666 46667).
              </dd>
            </dl>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '0.86rem', fontWeight: 600, marginBottom: '8px', color: 'var(--heading)' }}>
                Select Pack Size
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {product.packSizes.map((kg) => (
                  <button
                    key={kg}
                    type="button"
                    onClick={() => setSelectedKg(kg)}
                    className={`xmas-slider-dot${selectedKg === kg ? ' is-active' : ''}`}
                  >
                    {kg} kg
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '20px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #d5c8b4', borderRadius: '999px', overflow: 'hidden' }}>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  style={{ padding: '10px 14px', border: 'none', background: '#faf5e9', cursor: 'pointer' }}
                >
                  −
                </button>
                <span style={{ padding: '0 14px', fontWeight: 600 }}>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  style={{ padding: '10px 14px', border: 'none', background: '#faf5e9', cursor: 'pointer' }}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="btn-maroon"
                style={{ border: 'none', cursor: 'pointer', padding: '12px 26px' }}
              >
                {added ? 'Added to Cart ✓' : 'Add to Cart'}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="btn-outline"
                style={{ cursor: 'pointer', padding: '11px 20px' }}
              >
                {saved ? '♥ Saved in Wishlist' : '♡ Save to Wishlist'}
              </button>
            </div>

            <Link to="/bulk-order" style={{ color: 'var(--xmas-red)', fontWeight: 600, fontSize: '0.92rem' }}>
              Need wholesale / bulk bags? Enquire here →
            </Link>
          </div>
        </div>

        <section style={{ marginTop: '56px' }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.6rem', marginBottom: '20px', color: 'var(--heading)' }}>
            More Chennai Rice Varieties
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/products/${item.slug}`}
                className="xmas-product-card"
                style={{
                  background: '#fff',
                  borderRadius: '14px',
                  padding: '18px',
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'grid',
                  gap: '10px',
                  justifyItems: 'center',
                  textAlign: 'center',
                }}
              >
                <img src={item.image} alt={item.alt} style={{ height: '150px', width: 'auto', objectFit: 'contain' }} loading="lazy" />
                <strong style={{ fontFamily: 'var(--serif)', fontSize: '1.1rem' }}>{item.name}</strong>
                <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{item.tag}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
