import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: 'var(--ink)',
        borderTop: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '1.5rem 0'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          letterSpacing: '0.04em'
        }}
      >
        <span style={{ color: '#9CA3AF' }}>
          © {new Date().getFullYear()} BHANU AGRAWAL — BUILT WITH REACT &amp; VITE.
        </span>

        <button
          onClick={scrollToTop}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--accent-lime)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            fontWeight: '700',
            letterSpacing: '0.05em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            cursor: 'pointer'
          }}
        >
          <span>BACK TO TOP</span>
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
