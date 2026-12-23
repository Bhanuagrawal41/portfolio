import React, { useState } from 'react';
import { X, Sparkles, Github, CheckCircle2, Bot, Calendar, Clock } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const [aiSubject, setAiSubject] = useState('Dynamic Programming & React Microservices');
  const [aiDays, setAiDays] = useState(7);
  const [aiHours, setAiHours] = useState(3);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  const handleGeneratePlan = async (e) => {
    e.preventDefault();
    setAiLoading(true);
    setAiResult(null);

    try {
      const response = await fetch('/api/ai-demo/studysync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: aiSubject,
          days: Number(aiDays),
          hoursPerDay: Number(aiHours)
        })
      });
      const data = await response.json();
      if (data.success) {
        setAiResult(data.plan);
      }
    } catch (err) {
      console.error('AI Demo error:', err);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(17, 17, 17, 0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        overflowY: 'auto'
      }}
      onClick={onClose}
    >
      <div
        className="bold-card"
        style={{
          maxWidth: '820px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '2.25rem',
          background: 'var(--bg-cream)',
          position: 'relative',
          boxShadow: '8px 8px 0px var(--ink)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'var(--bg-white)',
            border: '2px solid var(--ink)',
            boxShadow: '2px 2px 0 var(--ink)',
            width: '38px',
            height: '38px',
            color: 'var(--ink)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div style={{ marginBottom: '1.75rem', paddingRight: '2.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.85rem' }}>
            <span className="tag-pill tag-pill-rounded" style={{ background: 'var(--accent-lime)' }}>
              {project.category}
            </span>
            <span className="tag-pill tag-pill-rounded">{project.date}</span>
          </div>

          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              fontWeight: '700',
              textTransform: 'uppercase',
              color: 'var(--ink)',
              marginBottom: '0.35rem',
              lineHeight: 1.1
            }}
          >
            {project.title}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              fontWeight: '600',
              color: 'var(--accent-blue)'
            }}
          >
            {project.subtitle}
          </p>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.75rem' }}>
          {project.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>

        {/* Highlights */}
        <div
          style={{
            background: 'var(--bg-white)',
            border: '2px solid var(--ink)',
            padding: '1.5rem',
            marginBottom: '1.75rem'
          }}
        >
          <h4
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: '700',
              color: 'var(--ink)',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            ENGINEERING HIGHLIGHTS &amp; ARCHITECTURE
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {project.highlights.map((h, i) => (
              <li
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.7rem',
                  fontSize: '0.92rem',
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.55
                }}
              >
                <CheckCircle2 size={17} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '0.18rem' }} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive StudySync AI Demo */}
        {project.hasInteractiveDemo && (
          <div
            style={{
              background: 'var(--accent-blue-soft)',
              border: '2px solid var(--ink)',
              boxShadow: '4px 4px 0 var(--ink)',
              padding: '1.5rem',
              marginBottom: '1.75rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
              <Bot size={20} color="var(--accent-blue)" />
              <h4
                className="font-display"
                style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--ink)', textTransform: 'uppercase' }}
              >
                LIVE AI STUDY PLAN GENERATOR
              </h4>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginBottom: '1.15rem' }}>
              Test the StudySync backend endpoint directly inside this modal.
            </p>

            <form onSubmit={handleGeneratePlan} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: '700',
                      marginBottom: '0.35rem'
                    }}
                  >
                    SUBJECT / TOPIC
                  </label>
                  <input
                    type="text"
                    value={aiSubject}
                    onChange={(e) => setAiSubject(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '2px solid var(--ink)',
                      background: 'var(--bg-white)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.88rem'
                    }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: '700',
                      marginBottom: '0.35rem'
                    }}
                  >
                    DAYS
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={aiDays}
                    onChange={(e) => setAiDays(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '2px solid var(--ink)',
                      background: 'var(--bg-white)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.88rem'
                    }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: '700',
                      marginBottom: '0.35rem'
                    }}
                  >
                    HOURS / DAY
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="16"
                    value={aiHours}
                    onChange={(e) => setAiHours(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '2px solid var(--ink)',
                      background: 'var(--bg-white)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.88rem'
                    }}
                  />
                </div>
              </div>

              <button type="submit" disabled={aiLoading} className="btn-bold btn-blue" style={{ alignSelf: 'flex-start' }}>
                <Sparkles size={15} />
                <span>{aiLoading ? 'GENERATING PLAN...' : 'GENERATE AI ROADMAP'}</span>
              </button>
            </form>

            {aiResult && (
              <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: '700', color: 'var(--accent-blue)' }}>
                  ⚡ {aiResult.overview}
                </div>
                {aiResult.schedule &&
                  aiResult.schedule.map((item) => (
                    <div
                      key={item.day}
                      style={{
                        background: 'var(--bg-white)',
                        border: '1.5px solid var(--ink)',
                        padding: '0.85rem 1rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: '700' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <Calendar size={13} /> DAY {item.day}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-orange)' }}>
                          <Clock size={13} /> {item.duration}
                        </span>
                      </div>
                      <div style={{ fontWeight: '700', fontSize: '0.92rem', marginBottom: '0.2rem' }}>{item.topic}</div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{item.task}</div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* Footer Actions */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '0.85rem',
            borderTop: '2px solid #DCD8CE',
            paddingTop: '1.25rem'
          }}
        >
          <a href={project.github} target="_blank" rel="noreferrer" className="btn-bold btn-dark">
            <Github size={16} />
            <span>VIEW ON GITHUB</span>
          </a>
        </div>
      </div>
    </div>
  );
}
