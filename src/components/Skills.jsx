import React from 'react';
import { Layout, Server, Cloud, Cpu } from 'lucide-react';
import { skills } from '../data/resumeData';

export default function Skills() {
  const columns = [
    {
      title: 'FRONTEND & WEB',
      bg: '#E8ECFF',
      icon: <Layout size={17} color="var(--ink)" />,
      items: ['React.js', 'JavaScript', 'REST APIs', 'Application Architecture', ...skills.cloudTools.filter((t) => ['Git', 'GitHub', 'Postman'].includes(t))]
    },
    {
      title: 'BACKEND & DATA',
      bg: '#FFEAE3',
      icon: <Server size={17} color="var(--ink)" />,
      items: ['Node.js', 'Express.js', 'Flask', '.NET (Familiar)', ...skills.databases]
    },
    {
      title: 'AI & CLOUD',
      bg: 'var(--accent-lime)',
      icon: <Cloud size={17} color="var(--ink)" />,
      items: ['Google Cloud Platform (GCP)', 'Cloud Functions', ...skills.appliedAI]
    },
    {
      title: 'CORE CS & LANGS',
      bg: 'var(--bg-white)',
      icon: <Cpu size={17} color="var(--ink)" />,
      items: [...skills.languages, ...skills.coreCS.slice(0, 5)]
    }
  ];

  return (
    <section id="skills" className="section-padding section-divider">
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
            <span className="section-kicker">04 / CAPABILITIES</span>
            <h2 className="section-heading">TOOLS &amp; TECHNOLOGIES</h2>
          </div>
          <p
            style={{
              fontSize: '0.88rem',
              color: 'var(--ink-secondary)',
              maxWidth: '340px'
            }}
          >
            Modern stack for scalable, high-velocity full-stack and AI builds.
          </p>
        </div>

        {/* 4-Column Skill Cards */}
        <div className="skills-grid-4">
          {columns.map((col) => (
            <div
              key={col.title}
              className="bold-card"
              style={{
                background: col.bg,
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: '0.85rem',
                    marginBottom: '1.15rem',
                    borderBottom: '1.5px solid rgba(17, 17, 17, 0.25)'
                  }}
                >
                  <span
                    className="font-display"
                    style={{
                      fontSize: '0.92rem',
                      fontWeight: '700',
                      letterSpacing: '0.02em',
                      color: 'var(--ink)'
                    }}
                  >
                    {col.title}
                  </span>
                  {col.icon}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {col.items.map((item) => (
                    <span
                      key={item}
                      className="tag-pill"
                      style={{
                        fontSize: '0.7rem',
                        background: 'var(--bg-white)',
                        color: 'var(--ink)'
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
