import React from 'react';
import { Download, ArrowRight, ArrowDown } from 'lucide-react';
import profileImg from '../assets/profile.png';

const Hero = ({ onScrollToProjects }) => {
  const handleScrollTo = (id) => {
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
    <section id="home" className="hero-section">
      {/* Decorative blobs */}
      <div className="bg-blob blob-purple"></div>
      <div className="bg-blob blob-blue"></div>

      <div className="container hero-container">
        <div className="hero-content">
          {/* Status Badge */}
          <div className="status-badge-container">
            <span className="status-dot"></span>
            <span className="status-text">Open To Opportunities</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Pooja Patole</span>
          </h1>
          <h2 className="hero-subtitle-role">Java Full Stack Developer</h2>
          <p className="hero-description">
            Computer Science & Engineering student passionate about Java development, web technologies, and building real-world software solutions.
          </p>

          {/* Action Buttons */}
          <div className="hero-actions">
            <button onClick={() => handleScrollTo('resume')} className="btn btn-primary">
              <Download size={18} />
              <span>Download Resume</span>
            </button>
            <button onClick={() => handleScrollTo('projects')} className="btn btn-secondary">
              <span>View Projects</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Highlights */}
          <div className="hero-highlights">
            <div className="highlight-item">
              <span className="highlight-icon">🚀</span>
              <div className="highlight-text">
                <h3>Projects</h3>
                <p>Completed & Portfolio Ready</p>
              </div>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">🏆</span>
              <div className="highlight-text">
                <h3>Certifications</h3>
                <p>Continuous learning</p>
              </div>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">💼</span>
              <div className="highlight-text">
                <h3>Learning</h3>
                <p>Active Student Journey</p>
              </div>
            </div>
          </div>

          <div className="current-learning-banner">
            <span className="learning-icon">☕</span>
            <p>
              <strong>Currently Learning:</strong> Java Full Stack Development (Spring Boot, Microservices, React.js)
            </p>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="profile-outer-glow">
            <div className="profile-border-gradient">
              <div className="profile-img-wrapper">
                <img 
                  src={profileImg} 
                  alt="Pooja Patole" 
                  className="profile-img" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="scroll-indicator" onClick={() => handleScrollTo('projects')}>
        <span>↓ Explore My Work</span>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-top: 120px;
          padding-bottom: 80px;
          position: relative;
          overflow: hidden;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: center;
          z-index: 10;
        }

        @media (max-width: 992px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }
        }

        .status-badge-container {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.25);
          color: #34d399;
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        @media (max-width: 992px) {
          .status-badge-container {
            justify-content: center;
          }
        }

        .status-dot {
          width: 8px;
          height: 8px;
          background-color: #10b981;
          border-radius: 50%;
          animation: pulse-glow 2s infinite;
        }

        .hero-title {
          font-family: var(--font-title);
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 0.5rem;
          letter-spacing: -0.03em;
        }

        .hero-subtitle-role {
          font-family: var(--font-title);
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1.5rem;
        }

        .hero-description {
          font-size: 1.125rem;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 600px;
          margin-bottom: 2rem;
        }

        @media (max-width: 992px) {
          .hero-title {
            font-size: 2.75rem;
          }
          .hero-subtitle-role {
            font-size: 1.75rem;
          }
          .hero-description {
            margin-left: auto;
            margin-right: auto;
            font-size: 1.05rem;
          }
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        @media (max-width: 992px) {
          .hero-actions {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .hero-actions {
            flex-direction: column;
            gap: 0.75rem;
            align-items: stretch;
            padding: 0 1rem;
          }
        }

        .hero-highlights {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 2.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 2rem;
        }

        @media (max-width: 768px) {
          .hero-highlights {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
        }

        .highlight-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          text-align: left;
        }

        @media (max-width: 992px) and (min-width: 769px) {
          .highlight-item {
            flex-direction: column;
            text-align: center;
          }
        }

        .highlight-icon {
          font-size: 1.75rem;
          background: rgba(124, 58, 237, 0.1);
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          border: 1px solid rgba(124, 58, 237, 0.2);
        }

        @media (max-width: 992px) {
          .highlight-icon {
            margin: 0 auto;
          }
        }

        .highlight-text h3 {
          font-family: var(--font-title);
          font-size: 1.1rem;
          font-weight: 700;
          color: #ffffff;
        }

        .highlight-text p {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .current-learning-banner {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(124, 58, 237, 0.06);
          border: 1px solid rgba(124, 58, 237, 0.15);
          padding: 1rem;
          border-radius: 12px;
          text-align: left;
        }

        @media (max-width: 992px) {
          .current-learning-banner {
            max-width: 600px;
            margin: 0 auto;
          }
        }

        .learning-icon {
          font-size: 1.5rem;
        }

        .current-learning-banner p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .current-learning-banner strong {
          color: #ffffff;
        }

        /* Profile image effects */
        .hero-image-container {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .profile-outer-glow {
          position: relative;
          border-radius: 50%;
          padding: 12px;
          background: rgba(124, 58, 237, 0.05);
          box-shadow: 0 0 50px rgba(124, 58, 237, 0.25);
          animation: float 6s infinite ease-in-out;
        }

        .profile-border-gradient {
          padding: 6px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--accent), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .profile-img-wrapper {
          width: 320px;
          height: 320px;
          border-radius: 50%;
          overflow: hidden;
          background: var(--bg-darker);
          border: 4px solid var(--bg-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .profile-outer-glow:hover .profile-img {
          transform: scale(1.05);
        }

        @media (max-width: 1200px) {
          .profile-img-wrapper {
            width: 270px;
            height: 270px;
          }
        }

        @media (max-width: 480px) {
          .profile-img-wrapper {
            width: 220px;
            height: 220px;
          }
          .profile-outer-glow {
            padding: 8px;
          }
        }

        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          color: var(--text-muted);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.3s ease, transform 0.3s ease;
          animation: bounce 2s infinite;
          z-index: 10;
        }

        .scroll-indicator:hover {
          color: var(--text-primary);
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translate(-50%, 0); }
          40% { transform: translate(-50%, -10px); }
          60% { transform: translate(-50%, -5px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
