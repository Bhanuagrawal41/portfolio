import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { experience } from '../data/resumeData';

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = experience[activeIndex];

  const badgeColors = [
    { bg: 'var(--accent-blue)', color: '#FFFFFF' },
    { bg: 'var(--accent-orange)', color: '#FFFFFF' },
    { bg: 'var(--accent-lime)', color: 'var(--ink)' },
    { bg: 'var(--ink)', color: '#FFFFFF' },
    { bg: 'var(--accent-blue)', color: '#FFFFFF' }
  ];

  const techByRole = {
    'sih-hackathon': ['MERN Stack', 'React.js', 'Node.js', 'Google Cloud (GCP)', 'CNN / AI', 'REST APIs'],
    'deloitte-virtual': ['Python', 'unittest', 'JSON Schemas', 'ISO 8601', 'IIoT Telemetry']
  };

  return (
    <section id="experience" className="section-padding section-divider">
      <div className="container">
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2.5rem'
          }}
        >
          <div>
            <span
              className="section-kicker-pill"
              style={{ background: 'var(--accent-orange)', color: '#FFFFFF' }}
            >
              02 / EXPERIENCE
            </span>
            <h2 className="section-heading">WHERE I&apos;VE BUILT</h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
            {experience.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    padding: '0.4rem 0.9rem',
                    borderRadius: '9999px',
                    border: '2px solid var(--ink)',
                    background: isSelected ? 'var(--accent-lime)' : 'var(--bg-white)',
                    color: 'var(--ink)',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '2px 2px 0 var(--ink)' : 'none',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {item.period}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Experience Layout */}
        <div className="experience-grid">
          {/* Left Dark Summary Card */}
          <div
            style={{
              background: 'var(--ink)',
              color: '#FFFFFF',
              border: '2px solid var(--ink)',
              boxShadow: 'var(--shadow-md)',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '310px'
            }}
          >
            <div>
              <span
                style={{
                  display: 'inline-block',
                  background: 'var(--accent-lime)',
                  color: 'var(--ink)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  padding: '0.25rem 0.7rem',
                  borderRadius: '9999px',
                  marginBottom: '1.25rem'
                }}
              >
                {current.type}
              </span>

              <h3
                className="font-display"
                style={{
                  fontSize: '1.65rem',
                  fontWeight: '700',
                  lineHeight: 1.15,
                  color: '#FFFFFF',
                  marginBottom: '0.5rem'
                }}
              >
                {current.company}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                  fontWeight: '600',
                  color: 'var(--accent-lime)'
                }}
              >
                {current.title}
              </p>
            </div>

            <div
              style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.18)',
                paddingTop: '1rem',
                marginTop: '2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: '#D1D5DB',
                textTransform: 'uppercase'
              }}
            >
              <span>{current.location}</span>
              <span>{current.period}</span>
            </div>
          </div>

          {/* Right White Contributions Card */}
          <div
            className="bold-card"
            style={{
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.5rem'
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    letterSpacing: '0.06em',
                    color: 'var(--ink-secondary)',
                    textTransform: 'uppercase'
                  }}
                >
                  KEY CONTRIBUTIONS &amp; IMPACT
                </span>
                <ArrowUpRight size={18} color="var(--ink)" />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: '1.25rem',
                  marginBottom: '1.75rem'
                }}
              >
                {current.highlights.slice(0, 4).map((highlight, i) => {
                  const badge = badgeColors[i % badgeColors.length];
                  return (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.75rem'
                      }}
                    >
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: badge.bg,
                          color: badge.color,
                          border: '1.5px solid var(--ink)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '0.15rem'
                        }}
                      >
                        {i + 1}
                      </span>
                      <p
                        style={{
                          fontSize: '0.86rem',
                          lineHeight: 1.55,
                          color: 'var(--ink-secondary)'
                        }}
                      >
                        {highlight}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div
              style={{
                borderTop: '1.5px solid #E5E2DA',
                paddingTop: '1.1rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}
            >
              {(techByRole[current.id] || []).map((tech) => (
                <span key={tech} className="tag-pill tag-pill-rounded">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
