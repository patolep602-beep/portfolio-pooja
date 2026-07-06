import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Identity */}
          <div className="footer-identity">
            <h3 className="footer-name">Pooja Patole</h3>
            <p className="footer-role">Java Full Stack Developer</p>
            <p className="footer-subrole">Computer Science & Engineering Student</p>
            <blockquote className="footer-quote">
              "Building Ideas Into Digital Solutions."
            </blockquote>
          </div>

          {/* Quick Links */}
          <div className="footer-links-group">
            <h4>Quick Links</h4>
            <div className="footer-links-grid">
              <button onClick={() => handleLinkClick('home')} className="footer-link">Home</button>
              <button onClick={() => handleLinkClick('about')} className="footer-link">About</button>
              <button onClick={() => handleLinkClick('timeline')} className="footer-link">Timeline</button>
              <button onClick={() => handleLinkClick('skills')} className="footer-link">Skills</button>
              <button onClick={() => handleLinkClick('projects')} className="footer-link">Projects</button>
              <button onClick={() => handleLinkClick('certificates')} className="footer-link">Certificates</button>
              <button onClick={() => handleLinkClick('resume')} className="footer-link">Resume</button>
              <button onClick={() => handleLinkClick('contact')} className="footer-link">Contact</button>
            </div>
          </div>

          {/* Socials & Contact */}
          <div className="footer-socials-group">
            <h4>Connect</h4>
            <div className="footer-socials-list">
              <a 
                href="https://www.linkedin.com/in/pooja-patole-92722137b/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-social-btn"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a 
                href="mailto:patolepooja2403@gmail.com" 
                className="footer-social-btn"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
            <div className="footer-email-text">
              <span>Primary Email:</span>
              <a href="mailto:patolepooja2403@gmail.com">patolepooja2403@gmail.com</a>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Pooja Patole. All rights reserved. | CSE Portfolio
          </p>
          <button onClick={handleScrollToTop} className="footer-scroll-top-btn" aria-label="Scroll to top">
            <ArrowUp size={16} />
            <span>Scroll to Top</span>
          </button>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: var(--bg-darker);
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding: 4rem 0 2rem 0;
          position: relative;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 1fr;
          gap: 3rem;
          align-items: start;
        }

        @media (max-width: 992px) {
          .footer-top {
            grid-template-columns: 1fr;
            gap: 2rem;
            text-align: center;
          }
        }

        .footer-identity {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          text-align: left;
        }

        @media (max-width: 992px) {
          .footer-identity {
            align-items: center;
            text-align: center;
          }
        }

        .footer-name {
          font-family: var(--font-title);
          font-size: 1.5rem;
          font-weight: 850;
          color: #ffffff;
          letter-spacing: -0.02em;
        }

        .footer-role {
          font-size: 1rem;
          font-weight: 600;
          color: var(--primary);
        }

        .footer-subrole {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .footer-quote {
          font-size: 0.95rem;
          color: var(--text-secondary);
          font-style: italic;
          margin-top: 0.75rem;
          border-left: 2px solid var(--secondary);
          padding-left: 0.75rem;
        }

        @media (max-width: 992px) {
          .footer-quote {
            border-left: none;
            padding-left: 0;
          }
        }

        .footer-links-group {
          text-align: left;
        }

        @media (max-width: 992px) {
          .footer-links-group {
            text-align: center;
          }
        }

        .footer-links-group h4, .footer-socials-group h4 {
          font-family: var(--font-title);
          font-size: 1.1rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1.25rem;
        }

        .footer-links-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem 1.5rem;
          max-width: 280px;
        }

        @media (max-width: 992px) {
          .footer-links-grid {
            margin: 0 auto;
          }
        }

        .footer-link {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 0.9rem;
          cursor: pointer;
          transition: color 0.2s ease;
          text-align: left;
        }

        .footer-link:hover {
          color: #ffffff;
        }

        .footer-socials-group {
          text-align: left;
        }

        @media (max-width: 992px) {
          .footer-socials-group {
            text-align: center;
          }
        }

        .footer-socials-list {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.25rem;
        }

        @media (max-width: 992px) {
          .footer-socials-list {
            justify-content: center;
          }
        }

        .footer-social-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .footer-social-btn:hover {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          border-color: transparent;
          transform: translateY(-2px);
        }

        .footer-email-text {
          font-size: 0.85rem;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .footer-email-text a {
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .footer-email-text a:hover {
          color: #ffffff;
        }

        .footer-divider {
          border: none;
          height: 1px;
          background-color: rgba(255, 255, 255, 0.05);
          margin: 3rem 0 1.5rem 0;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column-reverse;
            gap: 1rem;
            text-align: center;
          }
        }

        .footer-scroll-top-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 0.4rem;
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .footer-scroll-top-btn:hover {
          color: #ffffff;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
