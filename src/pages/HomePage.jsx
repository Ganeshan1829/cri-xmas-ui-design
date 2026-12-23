import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SectionHead from '../components/SectionHead';
import { BESTSELLERS } from '../data/products';
import {
  AMBASSADOR,
  ASSETS,
  BULK_BANNER,
  FAQS,
  HERO_DATA,
  WHY_TRUST_ITEMS,
  WHY_TRUST_TITLE,
} from '../data/homeData';

const TRUST_ICONS = {
  sourced: (
    <>
      <path d="M8 26c0 6 4.5 10 10 10h8c5.5 0 10-4 10-10" />
      <path d="M22 24c0-5 2-9 6-12" />
      <path d="M22 24c-1-4-3.5-6.5-7-8" />
      <path d="M22 24c1.5-3.5 4-5.5 7.5-6.5" />
      <path d="M22 24v6" />
    </>
  ),
  processed: (
    <>
      <path d="M22 8c4 6 7 10 7 14a7 7 0 1 1-14 0c0-4 3-8 7-14z" />
      <path d="M32 12l1.5 3.5L37 17l-3.5 1.5L32 22l-1.5-3.5L27 17l3.5-1.5z" />
      <path d="M13 30c-1.5 2-3.5 3-6 3" />
    </>
  ),
  quality: (
    <>
      <path d="M22 7l13 5v10c0 8-5.5 13.5-13 16-7.5-2.5-13-8-13-16V12z" />
      <ellipse cx="22" cy="21" rx="4" ry="7" transform="rotate(28 22 21)" />
    </>
  ),
  grains: (
    <>
      <circle cx="22" cy="22" r="15" />
      <ellipse cx="16" cy="17" rx="2" ry="4" transform="rotate(30 16 17)" />
      <ellipse cx="22" cy="15" rx="2" ry="4" transform="rotate(30 22 15)" />
      <ellipse cx="28" cy="18" rx="2" ry="4" transform="rotate(30 28 18)" />
      <ellipse cx="16" cy="26" rx="2" ry="4" transform="rotate(30 16 26)" />
      <ellipse cx="22" cy="24" rx="2" ry="4" transform="rotate(30 22 24)" />
      <ellipse cx="28" cy="27" rx="2" ry="4" transform="rotate(30 28 27)" />
    </>
  ),
  polish: (
    <>
      <ellipse cx="19" cy="19" rx="5.5" ry="10.5" transform="rotate(32 19 19)" />
      <path d="M14.5 22.5c1.8-3.2 4-5.8 6.8-7.6" />
      <circle cx="30" cy="30" r="7" />
      <path d="M26.8 30.2l2.3 2.3 4.2-4.6" />
    </>
  ),
  aroma: (
    <>
      <path d="M8 24h28c0 7-6 12-14 12S8 31 8 24z" />
      <path d="M6 24h32" />
      <path d="M17 17c2-2 0-4 0-6" />
      <path d="M22 16c2-2.5 0-4.5 0-7" />
      <path d="M27 17c2-2 0-4 0-6" />
    </>
  ),
};

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const currentProduct = BESTSELLERS[activeSlide];

  const prevSlide = () => setActiveSlide((i) => (i - 1 + BESTSELLERS.length) % BESTSELLERS.length);
  const nextSlide = () => setActiveSlide((i) => (i + 1) % BESTSELLERS.length);

  return (
    <main>
      {/* 1. HERO */}
      <section className="home-hero xmas-hero" id="home">
        {!videoError && (
          <video
            className={`hero-video${videoReady ? ' is-ready' : ''}`}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            src={ASSETS.heroVideoHD}
            onError={() => setVideoError(true)}
            onCanPlayThrough={() => setVideoReady(true)}
          />
        )}
        {videoError && <div className="hero-fallback" />}
        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="hero-tagline">{HERO_DATA.tagline}</p>
          <h1 className="home-hero-h1">{HERO_DATA.h1}</h1>
          <p className="home-hero-sub">{HERO_DATA.intro}</p>
          <div className="hero-ctas">
            {HERO_DATA.ctas.map((cta) => (
              <Link
                key={cta.to}
                to={cta.to}
                className={`hero-cta${cta.primary ? ' is-primary' : ''}`}
              >
                {cta.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="hero-estd">
          <div className="hero-estd-ring">
            <span className="hero-estd-label">Since</span>
            <span className="hero-estd-year">{HERO_DATA.estd}</span>
          </div>
        </div>

        <svg className="hero-curve" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,88 C240,34 520,18 810,34 C1080,49 1290,84 1440,64 L1440,150 L0,150 Z"
            fill={currentProduct.tint || '#F9F5EA'}
          />
          <path
            d="M0,88 C240,34 520,18 810,34 C1080,49 1290,84 1440,64"
            fill="none"
            stroke="url(#heroGoldRim)"
            strokeWidth="8"
            vectorEffect="non-scaling-stroke"
          />
          <defs>
            <linearGradient id="heroGoldRim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#8a6a25" />
              <stop offset="0.35" stopColor="#e3c878" />
              <stop offset="0.65" stopColor="#c69a3f" />
              <stop offset="1" stopColor="#8a6a25" />
            </linearGradient>
          </defs>
        </svg>
      </section>

      {/* 2. BESTSELLERS SHOWCASE SLIDER */}
      <section
        className="showcase xmas-showcase"
        style={{ backgroundColor: currentProduct.tint, '--showcase-bg': currentProduct.tint }}
        aria-label="Bestselling Chennai Rice Packs"
      >
        <div className="showcase-slide product-slide active-slide">
          <div className="huge-bg-text" aria-hidden="true">
            {currentProduct.ghost.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>

          <div className="slide-grid">
            <div className="slide-col slide-left">
              <div className="slide-num">{currentProduct.num}</div>
              <div className="slide-cat">
                <span className="slide-cat-rule" />
                {currentProduct.shortName}
              </div>
              <p className="slide-desc">{currentProduct.desc}</p>
              <div className="slide-buttons">
                <Link className="btn-maroon" to={currentProduct.shopPath}>
                  Buy Now
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 12h15m0 0l-6-6m6 6l-6 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <Link className="btn-outline" to="/rice-products">
                  View Products
                </Link>
              </div>
            </div>

            <div className="slide-center">
              <div className="product-bag-wrap xmas-pack-glow">
                <img
                  className="product-bag-img"
                  src={currentProduct.image}
                  alt={currentProduct.name}
                  width="600"
                  height="870"
                />
              </div>
            </div>

            <div className="slide-col slide-right">
              <h3 className="slide-name">{currentProduct.name}</h3>
              <div className="spec-item">
                <div className="spec-value">{currentProduct.packSize}</div>
                <div className="spec-label">Pack Size</div>
              </div>
              <div className="spec-item">
                <div className="spec-value">{currentProduct.riceType}</div>
                <div className="spec-label">Rice Type</div>
              </div>
              <div className="spec-item">
                <div className="spec-value">{currentProduct.idealFor}</div>
                <div className="spec-label">Ideal For</div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Slider Controls */}
        <div className="xmas-slider-controls">
          <button type="button" className="xmas-slider-btn" onClick={prevSlide} aria-label="Previous bestseller">
            ←
          </button>
          <div className="xmas-slider-dots" role="tablist" aria-label="Choose bestseller">
            {BESTSELLERS.map((item, idx) => (
              <button
                key={item.num}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                className={`xmas-slider-dot${idx === activeSlide ? ' is-active' : ''}`}
                onClick={() => setActiveSlide(idx)}
              >
                {item.shortName}
              </button>
            ))}
          </div>
          <button type="button" className="xmas-slider-btn" onClick={nextSlide} aria-label="Next bestseller">
            →
          </button>
        </div>
      </section>

      {/* 3. WHY TAMIL HOMES TRUST CHENNAI RICE */}
      <section className="feat">
        <div className="feat-band">
          <svg className="feat-cut feat-cut-top" viewBox="0 0 1440 46" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,0 L1440,0 L1440,10 C1080,52 420,52 0,10 Z" fill={currentProduct.tint} />
            <path
              d="M0,10 C420,52 1080,52 1440,10"
              fill="none"
              stroke="url(#featGoldRimTop)"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            <defs>
              <linearGradient id="featGoldRimTop" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#8a6a25" />
                <stop offset="0.35" stopColor="#e3c878" />
                <stop offset="0.65" stopColor="#c69a3f" />
                <stop offset="1" stopColor="#8a6a25" />
              </linearGradient>
            </defs>
          </svg>

          <h2 className="feat-title">{WHY_TRUST_TITLE}</h2>

          <div className="container feat-row">
            {WHY_TRUST_ITEMS.map((item) => (
              <div key={item.icon} className="feat-cell">
                <svg
                  className="feat-icon"
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                  stroke="#dcb96e"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {TRUST_ICONS[item.icon]}
                </svg>
                <h3 className="feat-label">
                  {item.label.map((word, idx) => (
                    <span key={word}>
                      {idx > 0 && ' '}
                      {word}
                    </span>
                  ))}
                </h3>
                <p className="feat-text">{item.text}</p>
              </div>
            ))}
          </div>

          <svg className="feat-cut feat-cut-bottom" viewBox="0 0 1440 46" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,46 L0,36 C420,-6 1080,-6 1440,36 L1440,46 Z" fill="#f9f5ea" />
            <path
              d="M0,36 C420,-6 1080,-6 1440,36"
              fill="none"
              stroke="url(#featGoldRimB)"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            <defs>
              <linearGradient id="featGoldRimB" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#8a6a25" />
                <stop offset="0.35" stopColor="#e3c878" />
                <stop offset="0.65" stopColor="#c69a3f" />
                <stop offset="1" stopColor="#8a6a25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* 4. BRAND AMBASSADOR */}
      <section className="celeb">
        <img
          className="celeb-decor celeb-decor-left"
          src={ASSETS.wheatRight}
          alt="Golden paddy stalks"
          width="400"
          height="603"
          aria-hidden="true"
        />
        <img
          className="celeb-decor celeb-decor-right"
          src={ASSETS.wheatRight}
          alt="Golden paddy stalks"
          width="400"
          height="603"
          aria-hidden="true"
        />

        <div className="container celeb-head">
          <SectionHead label={AMBASSADOR.label} title={AMBASSADOR.title} />
          <p className="celeb-blurb">{AMBASSADOR.blurb}</p>
        </div>

        <div className="container">
          <figure className="celeb-card celeb-spot is-lilac">
            <div className="celeb-spot-photo">
              <img src={AMBASSADOR.image} alt={AMBASSADOR.name} width="720" height="894" loading="lazy" />
            </div>
            <figcaption className="celeb-spot-body">
              <h3 className="celeb-spot-name is-long">
                <span className="celeb-spot-line">Actor Prabhu,</span>
                <span className="celeb-spot-line celeb-spot-title">Brand Ambassador of Chennai Rice</span>
              </h3>
              <svg className="celeb-mark" viewBox="0 0 40 28" aria-hidden="true">
                <path d="M0 28V15.4C0 6.9 5.2 1.2 14.4 0l1.6 4.5c-4.9 1.2-7.4 4-7.6 8.3H16V28H0zm24 0V15.4C24 6.9 29.2 1.2 38.4 0L40 4.5c-4.9 1.2-7.4 4-7.6 8.3H40V28H24z" />
              </svg>
              <span className="celeb-rule" aria-hidden="true" />
              <blockquote className="celeb-spot-quote">{AMBASSADOR.quote}</blockquote>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 5. BULK ORDER BANNER */}
      <section className="home-bulk" aria-labelledby="home-bulk-title">
        <div className="container home-bulk-inner">
          <div>
            <h2 id="home-bulk-title" className="home-bulk-title">
              {BULK_BANNER.title}
            </h2>
            <p className="home-bulk-text">{BULK_BANNER.text}</p>
          </div>
          <Link className="btn-maroon" to="/bulk-order">
            {BULK_BANNER.button}
          </Link>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="home-faq" id="faqs">
        <div className="container home-faq-inner">
          <SectionHead label="Good to Know" title="Chennai Rice – Frequently Asked Questions" />
          <div className="home-faq-list">
            {FAQS.map((item, idx) => (
              <details key={item.q} className="home-faq-item" open={idx === 0}>
                <summary>
                  <h3 className="home-faq-q">{item.q}</h3>
                  <span className="home-faq-icon" aria-hidden="true" />
                </summary>
                <p className="home-faq-a">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CHRISTMAS GREETING BAND ABOVE FOOTER */}
      <section className="xmas-greeting-band" aria-label="Christmas Greeting">
        <div className="container xmas-greeting-inner">
          <div className="xmas-greeting-ornament" aria-hidden="true">
            <span>✦</span>
            <span className="xmas-greeting-line" />
            <span>🎄</span>
            <span className="xmas-greeting-line" />
            <span>✦</span>
          </div>
          <h2 className="xmas-greeting-title">
            Warmest Christmas Wishes from Our Family Mill to Yours
          </h2>
          <p className="xmas-greeting-text">
            This festive season, gather around the table with wholesome South Indian meals crafted from Erode’s finest Ponni &amp; Idli rice. Wishing every home peace, joy, and abundance.
          </p>
          <div className="xmas-greeting-actions">
            <Link className="xmas-btn-gold" to="/rice-products">
              Explore Festive Rice Packs
            </Link>
            <Link className="xmas-btn-outline" to="/contact-us">
              Contact Our Erode Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
