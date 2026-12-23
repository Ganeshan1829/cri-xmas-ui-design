import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_FILTERS, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function ProductsPage() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const { toggleWishlist, isWishlisted, addToCart } = useStore();
  const [addedId, setAddedId] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesFilter = filter === 'all' || p.tags.includes(filter);
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.riceType.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const handleQuickAdd = (product) => {
    addToCart(product, product.packKg, 1);
    setAddedId(product.id);
    window.setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <main className="page-shell">
      <div className="page-hero-band">
        <div className="container">
          <h1>Chennai Rice Products</h1>
          <p>
            Ponni rice, Idli rice, and aged rice varieties milled and sealed at our Erode facility in 5 kg, 10 kg, 25 kg, and 26 kg packs.
          </p>
        </div>
      </div>

      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '28px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="tablist" aria-label="Filter rice packs">
            {PRODUCT_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`xmas-slider-dot${filter === f.id ? ' is-active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Ponni, Idli, Rajabhogam..."
            aria-label="Search rice products"
            style={{
              padding: '10px 14px',
              borderRadius: '999px',
              border: '1px solid rgba(201, 162, 74, 0.55)',
              minWidth: '240px',
              fontFamily: 'var(--sans)',
              background: '#fff',
            }}
          />
        </div>

        {filtered.length === 0 ? (
          <p style={{ color: 'var(--muted)', padding: '32px 0' }}>
            No rice packs matched your filter. Try clearing the search box.
          </p>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '24px',
            }}
          >
            {filtered.map((product) => {
              const saved = isWishlisted(product.id);
              return (
                <article
                  key={product.id}
                  className="xmas-product-card"
                  style={{
                    background: '#fff',
                    borderRadius: '16px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '10px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: 'var(--xmas-green)',
                          background: '#eef6f2',
                          padding: '4px 10px',
                          borderRadius: '999px',
                        }}
                      >
                        {product.tag}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          color: saved ? '#7B1E2B' : '#9c8c7e',
                          fontSize: '1.25rem',
                          lineHeight: 1,
                        }}
                      >
                        {saved ? '♥' : '♡'}
                      </button>
                    </div>

                    <Link
                      to={`/products/${product.slug}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '240px',
                        marginBottom: '14px',
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.alt}
                        loading="lazy"
                        style={{
                          maxHeight: '220px',
                          width: 'auto',
                          objectFit: 'contain',
                        }}
                      />
                    </Link>

                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', margin: '0 0 6px', color: 'var(--heading)' }}>
                      <Link to={`/products/${product.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {product.name}
                      </Link>
                    </h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.55, margin: '0 0 12px' }}>
                      {product.description}
                    </p>
                  </div>

                  <div>
                    <p style={{ fontSize: '0.82rem', color: '#4a2c22', fontWeight: 600, margin: '0 0 12px' }}>
                      Pack sizes: {product.packSizes.map((kg) => `${kg} kg`).join(' / ')}
                    </p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link
                        to={`/products/${product.slug}`}
                        className="btn-outline"
                        style={{ flex: 1, textAlign: 'center', padding: '9px 12px', fontSize: '0.86rem' }}
                      >
                        Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className="btn-maroon"
                        style={{ flex: 1, justifyContent: 'center', padding: '9px 12px', fontSize: '0.86rem', border: 'none', cursor: 'pointer' }}
                      >
                        {addedId === product.id ? 'Added ✓' : `Add ${product.packKg} kg`}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
