import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { personalInfo, education } from '../data/resumeData';

export default function AboutIDE() {
  return (
    <section id="about" className="section-padding section-divider">
      <div className="container">
        <div className="about-grid">
          {/* Column 1: Number & Geometric Accents */}
          <div>
            <span className="section-kicker">01 / WHO I AM</span>
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(3.2rem, 5.5vw, 4.5rem)',
                fontWeight: '700',
                lineHeight: 0.95,
                color: 'var(--ink)',
                marginBottom: '0.35rem'
              }}
            >
              01
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: '1.6rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                marginBottom: '1.4rem'
              }}
            >
              ABOUT ME
            </h2>

            {/* Three Geometric Shapes */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'var(--accent-blue)',
                  border: '2px solid var(--ink)'
                }}
              />
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  background: 'var(--accent-orange)',
                  border: '2px solid var(--ink)'
                }}
              />
              <div
                style={{
                  width: '54px',
                  height: '34px',
                  borderRadius: '9999px',
                  background: 'var(--accent-lime)',
                  border: '2px solid var(--ink)'
                }}
              />
            </div>
          </div>

          {/* Column 2: Editorial Narrative */}
          <div>
            <h3
              className="font-display"
              style={{
                fontSize: '1.35rem',
                fontWeight: '700',
                lineHeight: 1.3,
                letterSpacing: '-0.02em',
                color: 'var(--ink)',
                marginBottom: '1rem'
              }}
            >
              Bridging rigorous backend engineering with expressive, human-centered interfaces.
            </h3>
            <p
              style={{
                fontSize: '0.94rem',
                lineHeight: 1.7,
                color: 'var(--ink-secondary)'
              }}
            >
              {personalInfo.objective}
            </p>
          </div>

          {/* Column 3: Education & Philosophy Quote Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div
              style={{
                fontSize: '0.9rem',
                lineHeight: 1.65,
                color: 'var(--ink-secondary)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  color: 'var(--ink)',
                  marginBottom: '0.35rem'
                }}
              >
                <GraduationCap size={15} />
                <span>{education.institution} ({education.period})</span>
              </div>
              <p style={{ marginBottom: '0.25rem' }}>
                {education.degree} — <strong style={{ color: 'var(--ink)' }}>GPA {education.gpa}</strong>
              </p>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--ink-muted)'
                }}
              >
                <MapPin size={13} />
                <span>{education.location}</span>
              </div>
            </div>

            {/* Philosophy Quote Card */}
            <div
              className="bold-card"
              style={{
                padding: '1.25rem 1.35rem'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: '700',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-orange)',
                  marginBottom: '0.45rem'
                }}
              >
                ENGINEERING PHILOSOPHY
              </div>
              <p
                className="font-display"
                style={{
                  fontSize: '1.05rem',
                  fontWeight: '700',
                  lineHeight: 1.35,
                  color: 'var(--ink)'
                }}
              >
                &ldquo;Clarity over clutter. Every pixel and every query should earn its place.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
