import React from 'react';

function Ornament({ flip = false }) {
  return (
    <svg
      width="52"
      height="14"
      viewBox="0 0 52 14"
      fill="none"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <path d="M0 7h20" stroke="#c69a3f" strokeWidth="1" />
      <path d="M24 7l4-4 4 4-4 4-4-4z" fill="#c69a3f" />
      <path d="M34 7l3-3 3 3-3 3-3-3z" fill="#c69a3f" opacity="0.75" />
      <path d="M42 7l2.5-2.5L47 7l-2.5 2.5L42 7z" fill="#c69a3f" opacity="0.5" />
    </svg>
  );
}

export default function SectionHead({ label, title, divider = true }) {
  return (
    <div className="section-head" style={{ display: 'grid', gap: 14, justifyItems: 'center' }}>
      <div className="section-label">
        <Ornament />
        <span>{label}</span>
        <Ornament flip />
      </div>
      <h2 className="section-title">{title}</h2>
      {divider && (
        <svg width="60" height="10" viewBox="0 0 60 10" fill="none" aria-hidden="true">
          <path d="M0 5h22" stroke="#c69a3f" strokeWidth="1" />
          <circle cx="30" cy="5" r="3" stroke="#c69a3f" strokeWidth="1" fill="none" />
          <path d="M38 5h22" stroke="#c69a3f" strokeWidth="1" />
        </svg>
      )}
    </div>
  );
}
