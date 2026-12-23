import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'EXPERIENCE', href: '#experience' },
    { name: 'PROJECTS', href: '#work' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'ACHIEVEMENTS', href: '#achievements' }
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(245, 243, 238, 0.94)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '2px solid var(--ink)',
        transition: 'box-shadow 0.2s ease',
        boxShadow: scrolled ? '0 4px 0 rgba(17, 17, 17, 0.08)' : 'none'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '72px',
          gap: '1rem'
        }}
      >
        {/* Left: Brand Logo + Status Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <a
            href="#start"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem',
              textDecoration: 'none',
              color: 'var(--ink)'
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                background: 'var(--ink)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontWeight: '700',
                fontSize: '0.9rem',
                border: '1.5px solid var(--ink)'
              }}
            >
              B.
            </div>
            <span
              className="font-display"
              style={{
                fontSize: '1.05rem',
                fontWeight: '700',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase'
              }}
            >
              BHANU.DEV
            </span>
          </a>

          {/* Status Pill */}
          <div
            className="desktop-nav"
            style={{
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.25rem 0.7rem',
              border: '1.5px solid var(--ink)',
              borderRadius: '9999px',
              background: 'var(--bg-white)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              fontWeight: '600',
              letterSpacing: '0.03em'
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#22C55E',
                border: '1px solid var(--ink)',
                display: 'inline-block'
              }}
            />
            <span>OPEN TO WORK</span>
          </div>
        </div>

        {/* Center: Desktop Nav Links */}
        <nav
          className="desktop-nav"
          style={{
            alignItems: 'center',
            gap: '1.8rem'
          }}
        >
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.name}
                href={link.href}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  fontWeight: isActive ? '700' : '600',
                  letterSpacing: '0.05em',
                  color: isActive ? 'var(--accent-blue)' : 'var(--ink)',
                  textDecoration: 'none',
                  padding: '0.25rem 0',
                  borderBottom: isActive ? '2px solid var(--accent-blue)' : '2px solid transparent',
                  transition: 'color 0.15s ease, border-color 0.15s ease'
                }}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <a
            href="#contact"
            className="btn-bold btn-blue desktop-nav"
            style={{
              padding: '0.55rem 1.1rem',
              fontSize: '0.75rem'
            }}
          >
            GET IN TOUCH
          </a>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            style={{
              background: 'var(--bg-white)',
              border: 'var(--border-ink)',
              boxShadow: '2px 2px 0 var(--ink)',
              width: '40px',
              height: '40px',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--ink)'
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            background: 'var(--bg-cream)',
            borderTop: '2px solid var(--ink)',
            borderBottom: '2px solid var(--ink)',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                fontWeight: '700',
                color: 'var(--ink)',
                textDecoration: 'none',
                padding: '0.4rem 0',
                borderBottom: '1px solid #DCD8CE'
              }}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="btn-bold btn-blue"
            style={{ marginTop: '0.4rem', width: '100%' }}
          >
            GET IN TOUCH
          </a>
        </div>
      )}
    </header>
  );
}
