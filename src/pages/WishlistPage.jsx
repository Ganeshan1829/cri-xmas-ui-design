import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <main className="page-shell">
      <div className="page-hero-band">
        <div className="container">
          <h1>Saved Items (Wishlist)</h1>
          <p>Your saved Chennai Rice varieties are stored locally in your browser.</p>
        </div>
      </div>

      <div className="container">
        {savedProducts.length === 0 ? (
          <div className="xmas-form-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <h2 style={{ fontFamily: 'var(--serif)', marginTop: 0 }}>Your wishlist is empty</h2>
            <p style={{ color: 'var(--muted)' }}>Tap the heart icon on any rice pack to save it for later.</p>
            <Link to="/rice-products" className="btn-maroon" style={{ marginTop: '12px', display: 'inline-flex' }}>
              Browse Rice Packs
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
            {savedProducts.map((product) => (
              <article
                key={product.id}
                className="xmas-product-card"
                style={{ background: '#fff', borderRadius: '16px', padding: '20px', display: 'grid', gap: '12px' }}
              >
                <Link to={`/products/${product.slug}`} style={{ display: 'flex', justifyContent: 'center' }}>
                  <img src={product.image} alt={product.alt} style={{ height: '180px', objectFit: 'contain' }} />
                </Link>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.25rem', margin: 0 }}>{product.name}</h2>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>{product.tag}</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => addToCart(product, product.packKg, 1)}
                    className="btn-maroon"
                    style={{ flex: 1, justifyContent: 'center', border: 'none', cursor: 'pointer', padding: '9px 12px', fontSize: '0.85rem' }}
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className="btn-outline"
                    style={{ cursor: 'pointer', padding: '9px 12px', fontSize: '0.85rem' }}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
