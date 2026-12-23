import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ASSETS, NAV_LINKS } from '../data/homeData';
import { useStore } from '../context/StoreContext';

const formatBadge = (n) => (n > 9 ? '9+' : String(n));

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { cartCount, wishlistCount } = useStore();

  const isSolid = scrolled || pathname !== '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className={`nav-bar${isSolid ? ' nav-solid' : ''}`}>
      <div className="container nav-inner">
        <Link className="nav-logo" to="/" aria-label="Chennai Rice home">
          <img
            src={ASSETS.logo}
            alt="Chennai Rice Industries"
            width="240"
            height="258"
          />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link nav-active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link
            className="nav-icon"
            to="/wishlist"
            aria-label={wishlistCount ? `Saved items, ${wishlistCount} saved` : 'Saved items'}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 20s-7-4.35-9.5-8.5C1 8 2.5 4.5 6 4c2-.3 3.8.8 6 3 2.2-2.2 4-3.3 6-3 3.5.5 5 4 3.5 7.5C19 15.65 12 20 12 20z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            {wishlistCount > 0 && <span className="nav-badge">{formatBadge(wishlistCount)}</span>}
          </Link>

          <Link
            className="nav-icon"
            to="/cart"
            aria-label={cartCount ? `Cart, ${cartCount} items` : 'Cart'}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 4h2.2l2 11.2a1.6 1.6 0 0 0 1.6 1.3h8.5a1.6 1.6 0 0 0 1.6-1.25L20.5 8H6.2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="20" r="1.4" fill="currentColor" />
              <circle cx="17" cy="20" r="1.4" fill="currentColor" />
            </svg>
            {cartCount > 0 && <span className="nav-badge">{formatBadge(cartCount)}</span>}
          </Link>
        </div>

        <Link className="nav-cta" to="/bulk-order">
          Bulk Order
        </Link>

        <button
          type="button"
          className="nav-burger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className="nav-mobile">
          {NAV_LINKS.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link to="/wishlist" onClick={() => setMenuOpen(false)}>
            Saved Items{wishlistCount > 0 ? ` (${wishlistCount})` : ''}
          </Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            Cart{cartCount > 0 ? ` (${cartCount})` : ''}
          </Link>
          <Link className="nav-mobile-cta" to="/bulk-order" onClick={() => setMenuOpen(false)}>
            Bulk Order
          </Link>
        </div>
      )}
    </header>
  );
}
