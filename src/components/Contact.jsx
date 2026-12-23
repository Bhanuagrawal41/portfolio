import React, { useState } from 'react';
import { Mail, Download, ArrowUpRight, Send, Copy, Check, X } from 'lucide-react';
import { personalInfo } from '../data/resumeData';

export default function Contact({ onShowToast, onDownloadResume }) {
  const [showForm, setShowForm] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    if (onShowToast) onShowToast('Email copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setStatus({ type: 'success', text: data.message });
        setFormData({ name: '', email: '', subject: '', message: '' });
        if (onShowToast) onShowToast('Message sent successfully!');
      } else {
        setStatus({ type: 'error', text: data.error || 'Failed to submit form.' });
      }
    } catch (err) {
      console.error('Contact API error:', err);
      setStatus({ type: 'error', text: 'Server connection error. Please email directly.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      style={{
        background: 'var(--ink)',
        color: '#FFFFFF',
        padding: '5.5rem 0 3.5rem 0',
        borderTop: '2px solid var(--ink)'
      }}
    >
      <div className="container">
        <div className="contact-grid">
          {/* Left Column: Bold Headline & Info */}
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: '700',
                letterSpacing: '0.08em',
                color: 'var(--accent-lime)',
                display: 'inline-block',
                marginBottom: '0.85rem'
              }}
            >
              06 / CONTACT
            </span>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                fontWeight: '700',
                lineHeight: 0.98,
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
                color: '#FFFFFF',
                marginBottom: '1.5rem'
              }}
            >
              HAVE A PROJECT IN
              <br />
              MIND?{' '}
              <span style={{ color: 'var(--accent-lime)' }}>LET&apos;S TALK.</span>
            </h2>

            <p
              style={{
                fontSize: '0.95rem',
                lineHeight: 1.65,
                color: '#9CA3AF',
                maxWidth: '460px',
                marginBottom: '1.5rem'
              }}
            >
              Open to full-stack software engineering roles, AI product collaborations,
              and ambitious web builds.
            </p>

            {/* Quick Copy Email & Location */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem' }}>
              <button
                onClick={handleCopyEmail}
                style={{
                  background: '#1F1F1F',
                  border: '1.5px solid #374151',
                  color: '#E5E7EB',
                  padding: '0.5rem 0.9rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer'
                }}
              >
                {copiedEmail ? <Check size={14} color="var(--accent-lime)" /> : <Copy size={14} />}
                <span>{personalInfo.email}</span>
              </button>

              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: '#9CA3AF'
                }}
              >
                {personalInfo.phone} • {personalInfo.location}
              </span>
            </div>
          </div>

          {/* Right Column: Stacked Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-bold btn-blue"
              style={{
                width: '100%',
                justifyContent: 'space-between',
                border: '2px solid #FFFFFF',
                boxShadow: '4px 4px 0px #000000'
              }}
            >
              <span>{showForm ? 'CLOSE MESSAGE FORM' : 'SEND EMAIL / MESSAGE'}</span>
              {showForm ? <X size={16} /> : <Mail size={16} />}
            </button>

            <button
              onClick={onDownloadResume}
              className="btn-bold btn-lime"
              style={{
                width: '100%',
                justifyContent: 'space-between',
                border: '2px solid #FFFFFF',
                boxShadow: '4px 4px 0px #000000'
              }}
            >
              <span>DOWNLOAD RESUME</span>
              <Download size={16} />
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem' }}>
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="btn-bold btn-white"
                style={{
                  justifyContent: 'space-between',
                  boxShadow: '4px 4px 0px #000000'
                }}
              >
                <span>GITHUB</span>
                <ArrowUpRight size={15} />
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-bold btn-white"
                style={{
                  justifyContent: 'space-between',
                  boxShadow: '4px 4px 0px #000000'
                }}
              >
                <span>LINKEDIN</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Expandable Contact Form (Preserves /api/contact backend) */}
        {showForm && (
          <div
            style={{
              marginTop: '2.5rem',
              background: 'var(--bg-cream)',
              color: 'var(--ink)',
              border: '2px solid #FFFFFF',
              boxShadow: '6px 6px 0px var(--accent-lime)',
              padding: '2rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 className="font-display" style={{ fontSize: '1.35rem', fontWeight: '700', textTransform: 'uppercase' }}>
                SEND A DIRECT MESSAGE
              </h3>
              <a
                href={`mailto:${personalInfo.email}`}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: '700', color: 'var(--accent-blue)' }}
              >
                OR OPEN MAIL CLIENT ↗
              </a>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    padding: '0.8rem 1rem',
                    border: '2px solid var(--ink)',
                    background: 'var(--bg-white)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9rem'
                  }}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    padding: '0.8rem 1rem',
                    border: '2px solid var(--ink)',
                    background: 'var(--bg-white)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9rem'
                  }}
                />
              </div>

              <input
                type="text"
                name="subject"
                placeholder="Subject (e.g. Full-Stack Role / Collaboration)"
                value={formData.subject}
                onChange={handleChange}
                required
                style={{
                  padding: '0.8rem 1rem',
                  border: '2px solid var(--ink)',
                  background: 'var(--bg-white)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem'
                }}
              />

              <textarea
                name="message"
                rows="4"
                placeholder="Tell me about your team, project, or opportunity..."
                value={formData.message}
                onChange={handleChange}
                required
                style={{
                  padding: '0.8rem 1rem',
                  border: '2px solid var(--ink)',
                  background: 'var(--bg-white)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  resize: 'vertical'
                }}
              />

              {status && (
                <div
                  style={{
                    padding: '0.75rem 1rem',
                    border: '2px solid var(--ink)',
                    background: status.type === 'success' ? 'var(--accent-lime)' : 'var(--accent-orange-soft)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    fontWeight: '700'
                  }}
                >
                  {status.text}
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-bold btn-blue" style={{ alignSelf: 'flex-start' }}>
                <Send size={15} />
                <span>{loading ? 'SENDING...' : 'DISPATCH MESSAGE'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
