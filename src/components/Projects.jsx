import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Terminal, Layers } from 'lucide-react';
import { projects } from '../data/resumeData';

function BrowserMockup({ project, accent }) {
  return (
    <div
      style={{
        background: '#F5F3EE',
        border: '2px solid var(--ink)',
        boxShadow: '4px 4px 0px var(--ink)',
        overflow: 'hidden'
      }}
    >
      {/* macOS Top Bar */}
      <div
        style={{
          background: 'var(--ink)',
          padding: '0.6rem 0.9rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '2px solid var(--ink)'
        }}
      >
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#FF5F56' }} />
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#FFBD2E' }} />
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27C93F' }} />
        </div>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.66rem',
            fontWeight: '600',
            color: '#E5E7EB',
            letterSpacing: '0.05em',
            textTransform: 'uppercase'
          }}
        >
          {project.id}.app
        </span>
      </div>

      {/* Preview Body */}
      <div
        style={{
          padding: '1.5rem',
          minHeight: '220px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#EAE7DF'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              fontWeight: '700',
              background: accent,
              color: accent === 'var(--accent-lime)' ? 'var(--ink)' : '#FFFFFF',
              padding: '0.2rem 0.55rem',
              border: '1.5px solid var(--ink)'
            }}
          >
            SYSTEM PREVIEW
          </span>
          <Terminal size={16} color="var(--ink)" />
        </div>

        <div style={{ margin: '1.25rem 0' }}>
          <div
            className="font-display"
            style={{
              fontSize: '1.15rem',
              fontWeight: '700',
              color: 'var(--ink)',
              marginBottom: '0.4rem'
            }}
          >
            {project.subtitle}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--ink-secondary)',
              lineHeight: 1.5
            }}
          >
            {project.highlights[0]}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1.5px solid #D1CEC5',
            paddingTop: '0.75rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            fontWeight: '700',
            color: 'var(--ink)'
          }}
        >
          <span>{project.tags.slice(0, 3).join(' • ')}</span>
          <span>CLICK FOR DETAILS →</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'AI & Full-Stack', 'MERN & AI/ML', 'Cloud & Systems'];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category.toLowerCase().includes(filter.toLowerCase().replace(' & ', '')));

  const featuredList = filteredProjects.slice(0, 2);
  const secondaryList = filteredProjects.slice(2);

  return (
    <section id="work" className="section-padding section-divider">
      <div className="container">
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '1.75rem'
          }}
        >
          <div>
            <span className="section-kicker">03 / SELECTED PROJECTS</span>
            <h2 className="section-heading">FEATURED BUILDS</h2>
          </div>
          <p
            style={{
              fontSize: '0.88rem',
              color: 'var(--ink-secondary)',
              maxWidth: '340px'
            }}
          >
            Real-world applications engineered from scratch to cloud production.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '2.5rem'
          }}
        >
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  padding: '0.45rem 1rem',
                  border: '2px solid var(--ink)',
                  borderRadius: '9999px',
                  background: active ? 'var(--accent-lime)' : 'var(--bg-white)',
                  color: 'var(--ink)',
                  cursor: 'pointer',
                  boxShadow: active ? '3px 3px 0 var(--ink)' : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured Alternating Color-Blocked Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', marginBottom: secondaryList.length ? '2.5rem' : '0' }}>
          {featuredList.map((project, idx) => {
            const isBlue = idx % 2 === 0;
            const bg = isBlue ? 'var(--accent-blue)' : 'var(--accent-orange)';
            const textColor = isBlue ? '#FFFFFF' : 'var(--ink)';
            const subTextColor = isBlue ? '#E0E7FF' : '#1F2937';

            const previewBlock = (
              <div onClick={() => onSelectProject(project)} style={{ cursor: 'pointer' }}>
                <BrowserMockup
                  project={project}
                  accent={isBlue ? 'var(--accent-lime)' : 'var(--accent-blue)'}
                />
              </div>
            );

            const contentBlock = (
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem'
                  }}
                >
                  <span
                    style={{
                      background: isBlue ? 'var(--accent-lime)' : 'var(--bg-white)',
                      color: 'var(--ink)',
                      border: '1.5px solid var(--ink)',
                      borderRadius: '9999px',
                      padding: '0.25rem 0.75rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      fontWeight: '700',
                      textTransform: 'uppercase'
                    }}
                  >
                    {project.category}
                  </span>

                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      color: textColor
                    }}
                  >
                    {project.date}
                  </span>
                </div>

                <h3
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
                    fontWeight: '700',
                    lineHeight: 1.05,
                    letterSpacing: '-0.02em',
                    textTransform: 'uppercase',
                    color: textColor,
                    marginBottom: '0.85rem'
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.93rem',
                    lineHeight: 1.65,
                    color: subTextColor,
                    marginBottom: '1.25rem'
                  }}
                >
                  {project.summary}
                </p>

                {/* Tech Tags */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.45rem',
                    marginBottom: '1.6rem',
                    paddingBottom: '1.4rem',
                    borderBottom: isBlue ? '1.5px solid rgba(255,255,255,0.25)' : '1.5px solid rgba(17,17,17,0.2)'
                  }}
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tag-pill"
                      style={{
                        fontSize: '0.68rem',
                        background: 'var(--bg-white)',
                        color: 'var(--ink)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                  <button
                    onClick={() => onSelectProject(project)}
                    className={isBlue ? 'btn-bold btn-lime' : 'btn-bold btn-dark'}
                    style={{ padding: '0.72rem 1.25rem', fontSize: '0.75rem' }}
                  >
                    {project.hasInteractiveDemo && <Sparkles size={14} />}
                    <span>{project.hasInteractiveDemo ? 'LIVE AI DEMO' : 'VIEW DETAILS'}</span>
                    <ArrowUpRight size={15} />
                  </button>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-bold btn-white"
                    style={{ padding: '0.72rem 1.25rem', fontSize: '0.75rem' }}
                  >
                    <span>GITHUB</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            );

            return (
              <div
                key={project.id}
                style={{
                  background: bg,
                  border: '2px solid var(--ink)',
                  boxShadow: 'var(--shadow-lg)',
                  padding: '2.25rem'
                }}
              >
                <div className={isBlue ? 'featured-project-grid' : 'featured-project-grid-reverse'}>
                  {isBlue ? (
                    <>
                      {previewBlock}
                      {contentBlock}
                    </>
                  ) : (
                    <>
                      {contentBlock}
                      {previewBlock}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Secondary Projects Grid */}
        {secondaryList.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem'
            }}
          >
            {secondaryList.map((project) => (
              <div
                key={project.id}
                className="bold-card bold-card-interactive"
                style={{
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
                onClick={() => onSelectProject(project)}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1rem'
                    }}
                  >
                    <span
                      className="tag-pill tag-pill-rounded"
                      style={{ background: 'var(--accent-blue-soft)' }}
                    >
                      <Layers size={12} />
                      {project.category}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        color: 'var(--ink-muted)'
                      }}
                    >
                      {project.date}
                    </span>
                  </div>

                  <h3
                    className="font-display"
                    style={{
                      fontSize: '1.35rem',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      color: 'var(--ink)',
                      marginBottom: '0.5rem'
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.88rem',
                      lineHeight: 1.6,
                      color: 'var(--ink-secondary)',
                      marginBottom: '1.25rem'
                    }}
                  >
                    {project.summary}
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="tag-pill" style={{ fontSize: '0.68rem' }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderTop: '1.5px solid #E5E2DA',
                      paddingTop: '0.9rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      fontWeight: '700',
                      color: 'var(--accent-blue)'
                    }}
                  >
                    <span>INSPECT ARCHITECTURE</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
