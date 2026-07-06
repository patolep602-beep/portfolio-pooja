import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Section highlighters
      const sections = ['home', 'about', 'timeline', 'skills', 'projects', 'certificates', 'resume', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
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

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => handleLinkClick('home')}>
          <span className="logo-icon">☕</span>
          <span className="logo-text">Pooja<span className="logo-accent">.dev</span></span>
        </div>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`nav-item ${activeSection === link.id ? 'active' : ''}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="navbar-actions">
          <button 
            onClick={() => handleLinkClick('resume')}
            className="nav-btn-resume"
          >
            <Download size={16} />
            <span>Resume</span>
          </button>
          
          <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`mobile-nav-item ${activeSection === link.id ? 'active' : ''}`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => handleLinkClick('resume')}
            className="mobile-nav-btn-resume"
          >
            <Download size={18} />
            <span>Download Resume</span>
          </button>
        </div>
      )}

      {/* CSS Styles for Navbar */}
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 80px;
          z-index: 1000;
          transition: all 0.3s ease;
          border-bottom: 1px solid transparent;
        }

        .navbar-scrolled {
          background: rgba(5, 8, 22, 0.75);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          height: 70px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
        }

        .navbar-container {
          max-width: 1200px;
          height: 100%;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 1.5rem;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-title);
          font-weight: 800;
          font-size: 1.35rem;
          cursor: pointer;
        }

        .logo-icon {
          font-size: 1.5rem;
        }

        .logo-text {
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }

        .logo-accent {
          color: var(--secondary);
        }

        .navbar-links {
          display: flex;
          gap: 1.5rem;
        }

        @media (max-width: 992px) {
          .navbar-links {
            display: none;
          }
        }

        .nav-item {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-family: var(--font-body);
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          position: relative;
          padding: 0.5rem 0.25rem;
          transition: color 0.3s ease;
        }

        .nav-item:hover {
          color: var(--text-primary);
        }

        .nav-item::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          transition: width 0.3s ease;
        }

        .nav-item.active {
          color: #ffffff;
        }

        .nav-item.active::after {
          width: 100%;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .nav-btn-resume {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1.25rem;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 600;
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(168, 85, 247, 0.15));
          border: 1px solid rgba(168, 85, 247, 0.3);
          color: #ffffff;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .nav-btn-resume:hover {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          border-color: transparent;
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
          transform: translateY(-1px);
        }

        @media (max-width: 576px) {
          .nav-btn-resume {
            display: none;
          }
        }

        .navbar-toggle {
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          display: none;
          padding: 0.25rem;
        }

        @media (max-width: 992px) {
          .navbar-toggle {
            display: block;
          }
        }

        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background: rgba(5, 8, 22, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--glass-border);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          animation: slideDown 0.3s ease forwards;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .mobile-nav-item {
          background: none;
          border: none;
          color: var(--text-secondary);
          text-align: left;
          font-size: 1.1rem;
          font-weight: 500;
          cursor: pointer;
          padding: 0.25rem 0;
          transition: color 0.2s ease;
        }

        .mobile-nav-item:hover, .mobile-nav-item.active {
          color: #ffffff;
          padding-left: 0.25rem;
          border-left: 2px solid var(--primary);
        }

        .mobile-nav-btn-resume {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding: 0.75rem;
          border-radius: 8px;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          border: none;
          color: white;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          margin-top: 0.5rem;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
