import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutIDE from './components/AboutIDE';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState('start');
  const [toastMessage, setToastMessage] = useState(null);

  // Active section scroll observer
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['start', 'about', 'experience', 'work', 'skills', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShowToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Bhanu_Agrawal_Software_Engineer_Resume.pdf';
    link.download = 'Bhanu_Agrawal_Software_Engineer_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    handleShowToast('Resume PDF downloaded successfully!');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-cream)', color: 'var(--ink)' }}>
      {/* Sticky Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Main Page Sections matching Stitch order */}
      <main>
        <Hero onDownloadResume={handleDownloadResume} />
        <AboutIDE />
        <Experience />
        <Projects onSelectProject={setSelectedProject} />
        <Skills />
        <Achievements />
        <Contact onShowToast={handleShowToast} onDownloadResume={handleDownloadResume} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}

      {/* Toast Feedback Popup */}
      {toastMessage && (
        <div className="toast-notification">
          <span>⚡ {toastMessage}</span>
        </div>
      )}
    </div>
  );
}
