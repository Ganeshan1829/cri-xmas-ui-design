import React from 'react';
import { Link } from 'react-router-dom';
import { ASSETS, FOOTER_DATA } from '../data/homeData';

const SOCIAL_ICONS = {
  instagram: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="4.2" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="16.2" cy="7.9" r="1" fill="currentColor" />
    </>
  ),
  facebook: (
    <path
      d="M13.5 8H12c-1 0-1.5.5-1.5 1.5V11H13l-.4 2.5h-2.1V20H8v-6.5H6V11h2V9.2C8 7 9.3 5.8 11.3 5.8c.9 0 1.7.1 2.2.15z"
      fill="currentColor"
    />
  ),
  linkedin: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M8.6 10.6v5M8.6 8.2v.1M11.4 15.6v-5m0 2.4c0-1.6 1-2.4 2.2-2.4 1.1 0 1.8.8 1.8 2.2v2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  youtube: (
    <>
      <rect x="4" y="6.5" width="16" height="11" rx="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M10.5 9.8l4.2 2.2-4.2 2.2z" fill="currentColor" />
    </>
  ),
};

export default function Footer() {
  return (
    <footer className="site-footer xmas-footer">
      {/* Snowy paddy-field silhouette along the top of the deep-green Christmas footer */}
      <div className="xmas-footer-silhouette" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            d="M0,70 C180,38 360,84 560,56 C760,28 960,76 1180,48 C1310,32 1380,50 1440,42 L1440,90 L0,90 Z"
            fill="#0b2e22"
          />
          <path
            d="M0,74 C220,56 420,88 680,62 C920,38 1140,80 1440,54 L1440,90 L0,90 Z"
            fill="#0F3D2E"
          />
          {/* Subtle snow-kissed rim */}
          <path
            d="M0,74 C220,56 420,88 680,62 C920,38 1140,80 1440,54"
            fill="none"
            stroke="rgba(249, 245, 234, 0.42)"
            strokeWidth="2.5"
          />
          {/* Paddy stalk silhouettes */}
          <g stroke="#C9A24A" strokeWidth="1.2" fill="none" opacity="0.55">
            <path d="M90,74 Q94,48 84,30 M90,54 Q98,44 102,38" />
            <path d="M115,72 Q122,46 112,26 M118,52 Q126,42 130,36" />
            <path d="M1320,62 Q1326,38 1316,20 M1322,44 Q1330,35 1334,28" />
            <path d="M1345,60 Q1350,36 1342,18 M1347,42 Q1355,34 1358,28" />
          </g>
        </svg>
      </div>

      <div className="container foot-main">
        <div className="foot-brand">
          <Link to="/" className="foot-logo" aria-label="Chennai Rice home">
            <img src={ASSETS.logoFooter} alt="Chennai Rice Industries" width="180" height="194" loading="lazy" />
          </Link>
          <div className="foot-social">
            {FOOTER_DATA.social.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="foot-social-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {SOCIAL_ICONS[s.key]}
                </svg>
              </a>
            ))}
          </div>
          <div className="foot-fssai">
            <img src={ASSETS.fssaiLogo} alt="FSSAI" width="835" height="458" loading="lazy" />
            <p>
              <span>Lic. No.</span>
              <strong>{FOOTER_DATA.fssai}</strong>
            </p>
          </div>
        </div>

        <div className="foot-cols">
          {FOOTER_DATA.columns.map((col) => (
            <nav key={col.head} className="foot-col" aria-labelledby={`foot-${col.head}`}>
              <h2 className="foot-title" id={`foot-${col.head}`}>
                {col.head}
              </h2>
              <span className="foot-rule" aria-hidden="true" />
              <ul>
                {col.links.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="foot-reach">
          <h2 className="foot-title">Reach Us</h2>
          <span className="foot-rule" aria-hidden="true" />
          <address className="foot-company">
            <strong className="foot-company-name">{FOOTER_DATA.company}</strong>
            <span className="foot-line">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.8" r="2.3" />
              </svg>
              <span>{FOOTER_DATA.address.join(' ')}</span>
            </span>
            <span className="foot-line">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
              </svg>
              <a href={`tel:${FOOTER_DATA.phone.replace(/\s/g, '')}`}>
                {FOOTER_DATA.phone.replace('+91 ', '')}
              </a>
            </span>
            <span className="foot-line">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                <path d="M4 7l8 6 8-6" />
              </svg>
              <a href={`mailto:${FOOTER_DATA.email}`}>{FOOTER_DATA.email}</a>
            </span>
            <span className="foot-gstin">GSTIN {FOOTER_DATA.gstin}</span>
          </address>

          <a
            className="foot-wa"
            href="https://wa.me/917066646667?text=Hi%20Chennai%20Rice%2C%20I%20would%20like%20to%20know%20more%20about%20your%20rice."
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.1 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.2z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="foot-bottom">
        <div className="container foot-bottom-inner">
          <p>© {new Date().getFullYear()} Chennai Rice Industries India Pvt. Ltd. All rights reserved.</p>
          <p className="xmas-foot-note">Season’s Greetings from Erode, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
