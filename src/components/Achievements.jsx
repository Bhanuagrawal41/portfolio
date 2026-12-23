import React from 'react';
import { Code2, Cloud, Award } from 'lucide-react';
import { leetCodeStats } from '../data/resumeData';

export default function Achievements() {
  const cards = [
    {
      pill: 'ALGORITHMS',
      bigText: `${leetCodeStats.solvedTotal}+`,
      title: 'DSA PROBLEMS SOLVED',
      description: `Solved ${leetCodeStats.solvedTotal}+ algorithmic problems on LeetCode (${leetCodeStats.easy} Easy, ${leetCodeStats.medium} Medium, ${leetCodeStats.hard} Hard) covering Arrays, Trees, Graphs, and Dynamic Programming.`,
      bg: 'var(--accent-lime)',
      textColor: 'var(--ink)',
      subColor: '#1F2937',
      icon: <Code2 size={18} color="var(--ink)" />
    },
    {
      pill: 'CLOUD',
      bigText: 'GCP',
      title: 'GOOGLE CLOUD CERTIFIED',
      description:
        'Earned Google Cloud Engineering Certificate (Oct 2025) and Google Cloud Computing Foundations (Mar 2024) via Google Cloud Skills Boost, deploying scalable services and AI workloads.',
      bg: 'var(--accent-blue)',
      textColor: '#FFFFFF',
      subColor: '#E0E7FF',
      icon: <Cloud size={18} color="#FFFFFF" />
    },
    {
      pill: 'RECOGNITION',
      bigText: '100%',
      title: 'DELOITTE & CODING BADGES',
      description: `Achieved 100% automated test pass rate in Deloitte Australia Virtual Internship (Forage), plus LeetCode ${leetCodeStats.badges.join(' & ')}.`,
      bg: 'var(--accent-orange)',
      textColor: 'var(--ink)',
      subColor: '#1F2937',
      icon: <Award size={18} color="var(--ink)" />
    }
  ];

  return (
    <section id="achievements" className="section-padding section-divider">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span
            className="section-kicker-pill"
            style={{ background: 'var(--accent-orange)', color: '#FFFFFF' }}
          >
            05 / RECOGNITION
          </span>
          <h2 className="section-heading">ACHIEVEMENTS &amp; CREDENTIALS</h2>
        </div>

        {/* 3-Column Color-Blocked Cards */}
        <div className="achievements-grid-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bold-card bold-card-interactive"
              style={{
                background: card.bg,
                padding: '1.85rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '260px'
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.5rem'
                  }}
                >
                  <span
                    className="tag-pill tag-pill-rounded"
                    style={{
                      background: 'var(--bg-white)',
                      color: 'var(--ink)',
                      fontSize: '0.66rem'
                    }}
                  >
                    {card.pill}
                  </span>
                  {card.icon}
                </div>

                <div
                  className="font-display"
                  style={{
                    fontSize: 'clamp(2.4rem, 4vw, 3.2rem)',
                    fontWeight: '700',
                    lineHeight: 1,
                    color: card.textColor,
                    marginBottom: '0.45rem'
                  }}
                >
                  {card.bigText}
                </div>

                <h3
                  className="font-display"
                  style={{
                    fontSize: '1.02rem',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    color: card.textColor,
                    marginBottom: '0.85rem',
                    letterSpacing: '0.01em'
                  }}
                >
                  {card.title}
                </h3>
              </div>

              <p
                style={{
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                  color: card.subColor
                }}
              >
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
