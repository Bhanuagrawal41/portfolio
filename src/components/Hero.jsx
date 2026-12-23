import React from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { personalInfo, education } from '../data/resumeData';

export default function Hero({ onDownloadResume }) {
  return (
    <section
      id="start"
      style={{
        padding: '4.5rem 0 5rem 0',
        position: 'relative'
      }}
    >
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="animate-fade-up">
            {/* Top Metadata Row */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.85rem',
                marginBottom: '1.6rem'
              }}
            >
              <span
                style={{
                  background: 'var(--ink)',
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  letterSpacing: '0.06em',
                  padding: '0.32rem 0.75rem',
                  textTransform: 'uppercase'
                }}
              >
                CLASS OF 2027 • B.TECH CSE
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: '600',
                  color: 'var(--ink-secondary)',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase'
                }}
              >
                JAIPUR, INDIA • {education.gpa} GPA
              </span>
            </div>

            {/* Oversized Bold Headline */}
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.85rem, 6vw, 4.75rem)',
                fontWeight: '700',
                lineHeight: 0.98,
                letterSpacing: '-0.035em',
                textTransform: 'uppercase',
                color: 'var(--ink)',
                marginBottom: '1.4rem'
              }}
            >
              HEY, I&apos;M BHANU.
              <br />
              I BUILD THINGS FOR
              <br />
              THE{' '}
              <span
                style={{
                  background: 'var(--accent-lime)',
                  border: '2px solid var(--ink)',
                  boxShadow: '4px 4px 0px var(--ink)',
                  padding: '0.02em 0.25em',
                  display: 'inline-block',
                  lineHeight: 1.02
                }}
              >
                WEB.
              </span>
            </h1>

            {/* Role Subtitle */}
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.05rem',
                fontWeight: '700',
                color: 'var(--ink)',
                marginBottom: '0.85rem',
                letterSpacing: '-0.01em'
              }}
            >
              Software Engineer <span style={{ color: 'var(--accent-orange)', margin: '0 0.35rem' }}>|</span> Full-Stack Developer <span style={{ color: 'var(--accent-blue)', margin: '0 0.35rem' }}>|</span> AI Enthusiast
            </p>

            {/* Concise Bio */}
            <p
              style={{
                fontSize: '0.98rem',
                lineHeight: 1.65,
                color: 'var(--ink-secondary)',
                maxWidth: '560px',
                marginBottom: '2rem'
              }}
            >
              Designing fast, accessible web products and intelligent systems — combining
              clean full-stack architecture with applied AI and Google Cloud infrastructure.
            </p>

            {/* Action Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '2.25rem'
              }}
            >
              <a href="#work" className="btn-bold btn-blue">
                <span>EXPLORE MY WORK</span>
                <ArrowRight size={16} />
              </a>

              <button onClick={onDownloadResume} className="btn-bold btn-white">
                <FileText size={16} />
                <span>DOWNLOAD RESUME</span>
              </button>
            </div>

            {/* Bottom Social Links */}
            <div
              style={{
                borderTop: '1.5px solid #DCD8CE',
                paddingTop: '1.15rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '1.25rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: '700'
              }}
            >
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--ink)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                GITHUB <ArrowUpRight size={14} />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--ink)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                LINKEDIN <ArrowUpRight size={14} />
              </a>
              <a
                href={personalInfo.socials.leetcode}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--ink)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                LEETCODE <ArrowUpRight size={14} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                style={{
                  color: 'var(--ink-secondary)',
                  textDecoration: 'none',
                  fontWeight: '500'
                }}
              >
                {personalInfo.email}
              </a>
            </div>
          </div>

          {/* Right Column: Geometric Editorial Stack Card */}
          <div
            className="bold-card animate-fade-up"
            style={{
              padding: '1.25rem',
              background: 'var(--bg-white)'
            }}
          >
            {/* Card Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: '0.85rem',
                marginBottom: '1rem',
                borderBottom: '1.5px solid #E5E2DA',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                fontWeight: '600',
                color: 'var(--ink-secondary)'
              }}
            >
              <span>BHANU_AGRAWAL // STACK</span>
              <span>2024–2027</span>
            </div>

            {/* Top 2 Geometric Blocks */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.9rem',
                marginBottom: '0.9rem'
              }}
            >
              {/* Cobalt Blue Block */}
              <div
                style={{
                  background: 'var(--accent-blue)',
                  border: '2px solid var(--ink)',
                  padding: '1.1rem',
                  minHeight: '145px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative'
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'var(--accent-lime)',
                    border: '2px solid var(--ink)'
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: '700',
                    color: '#FFFFFF',
                    letterSpacing: '0.06em'
                  }}
                >
                  FULLSTACK
                </span>
              </div>

              {/* Vivid Orange Block */}
              <div
                style={{
                  background: 'var(--accent-orange)',
                  border: '2px solid var(--ink)',
                  padding: '1.1rem 1.1rem 0 1.1rem',
                  minHeight: '145px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  overflow: 'hidden'
                }}
              >
                <span
                  style={{
                    alignSelf: 'flex-end',
                    background: 'var(--bg-white)',
                    border: '1.5px solid var(--ink)',
                    borderRadius: '9999px',
                    padding: '0.18rem 0.65rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    fontWeight: '700',
                    color: 'var(--ink)'
                  }}
                >
                  SYSTEMS
                </span>
                <div
                  style={{
                    width: '105px',
                    height: '54px',
                    background: 'var(--ink)',
                    borderTopLeftRadius: '999px',
                    borderTopRightRadius: '999px'
                  }}
                />
              </div>
            </div>

            {/* Middle Lime Strip */}
            <div
              style={{
                background: 'var(--accent-lime)',
                border: '2px solid var(--ink)',
                padding: '0.95rem 1.1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '1rem'
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.62rem',
                    fontWeight: '700',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    marginBottom: '0.15rem'
                  }}
                >
                  CORE ARCHITECTURE
                </div>
                <div
                  className="font-display"
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: '700',
                    color: 'var(--ink)'
                  }}
                >
                  React • Node.js • Java • AI
                </div>
              </div>
              <a
                href="#work"
                aria-label="View projects"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'var(--bg-white)',
                  border: '2px solid var(--ink)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--ink)',
                  flexShrink: 0,
                  textDecoration: 'none'
                }}
              >
                <ArrowRight size={16} />
              </a>
            </div>

            {/* Bottom Pills */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                justifyContent: 'space-between'
              }}
            >
              <span className="tag-pill tag-pill-rounded" style={{ background: 'var(--accent-blue-soft)' }}>
                MERN STACK
              </span>
              <span className="tag-pill tag-pill-rounded" style={{ background: 'var(--accent-orange-soft)' }}>
                CLOUD / GCP
              </span>
              <span className="tag-pill tag-pill-rounded">
                150+ LEETCODE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
