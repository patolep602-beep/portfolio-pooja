import React from 'react';
import { Check, Star, ArrowUpRight, ExternalLink, Activity, Users, ShieldAlert } from 'lucide-react';
import medicalImg from '../assets/project_medical.png';

const FeaturedProject = ({ onExplore }) => {
  const projectStats = [
    { label: "Active Patient Records", value: "1,200+", icon: <Users size={16} /> },
    { label: "Invoices Generated", value: "4,500+", icon: <Activity size={16} /> },
    { label: "System Accuracy", value: "99.9%", icon: <ShieldAlert size={16} /> }
  ];

  const features = [
    "Patient Profile & History Management",
    "Automated Invoice Generation",
    "Billing Records & Financial Ledger",
    "Secure Payment Gateway Mockup",
    "Interactive Financial Analytics & Reports",
    "Role-Based Administrative Access Control"
  ];

  const techStack = ["Java", "React.js", "Node.js", "Express.js", "MySQL"];

  return (
    <section id="featured-project" className="featured-section">
      <div className="container">
        <div className="section-header">
          <h2>Featured Showcase</h2>
          <p>A deep dive into my primary real-world application.</p>
        </div>

        <div className="glass-card featured-card">
          <div className="featured-banner-label">
            <Star size={14} className="star-icon" />
            <span>FEATURED PROJECT</span>
          </div>

          <div className="featured-layout">
            {/* Visual Panel */}
            <div className="featured-visual">
              <div className="featured-image-wrapper">
                <img 
                  src={medicalImg} 
                  alt="Medical Billing Management System" 
                  className="featured-image" 
                />
                <div className="image-overlay-glow"></div>
              </div>
              
              {/* Statistics Grid */}
              <div className="stats-grid">
                {projectStats.map((stat, idx) => (
                  <div key={idx} className="stat-card">
                    <div className="stat-header">
                      <span className="stat-icon">{stat.icon}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                    <span className="stat-value">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Content Panel */}
            <div className="featured-details">
              <span className="project-category">HEALTHCARE IT SOLUTION</span>
              <h3 className="project-title">🏥 Medical Billing Management System</h3>
              
              <div className="status-badges-group">
                <span className="status-badge badge-done">✅ Completed</span>
                <span className="status-badge badge-prod">🚀 Production Ready</span>
                <span className="status-badge badge-real">🏥 Real World Solution</span>
              </div>

              <p className="project-description">
                A complete healthcare billing platform designed to streamline patient billing, automate invoice generation, track payment collections, generate structured audit reports, and manage secure administrative workflows for clinics and healthcare organizations.
              </p>

              <div className="features-checklist">
                <h4 className="checklist-title">Key Core Modules:</h4>
                <div className="checklist-grid">
                  {features.map((feature, idx) => (
                    <div key={idx} className="checklist-item">
                      <span className="check-bullet">✔</span>
                      <span className="feature-text">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="project-tech-group">
                <h4 className="tech-title">Technology Stack:</h4>
                <div className="tech-badges-list">
                  {techStack.map((tech, idx) => (
                    <span key={idx} className="badge badge-accent">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions">
                <button 
                  onClick={() => onExplore(0)} 
                  className="btn btn-primary btn-explore"
                >
                  <span>Explore Project Details</span>
                  <ArrowUpRight size={18} />
                </button>
                
                <a 
                  href="https://github.com/pooja-patole" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary btn-github"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                  <span>GitHub Repository</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .featured-section {
          background-color: rgba(5, 8, 22, 0.4);
          position: relative;
        }

        .featured-card {
          padding: 3rem 2.5rem;
          border-color: rgba(124, 58, 237, 0.2);
          background: linear-gradient(180deg, rgba(10, 12, 30, 0.6) 0%, rgba(5, 8, 22, 0.9) 100%);
        }

        @media (max-width: 768px) {
          .featured-card {
            padding: 2rem 1.5rem;
          }
        }

        .featured-banner-label {
          position: absolute;
          top: 0;
          right: 3rem;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          color: white;
          padding: 0.5rem 1.25rem;
          border-bottom-left-radius: 8px;
          border-bottom-right-radius: 8px;
          font-family: var(--font-title);
          font-weight: 800;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3);
          z-index: 10;
        }

        @media (max-width: 768px) {
          .featured-banner-label {
            right: 1.5rem;
          }
        }

        .star-icon {
          animation: pulse-glow 1.5s infinite;
        }

        .featured-layout {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 3.5rem;
          align-items: start;
        }

        @media (max-width: 992px) {
          .featured-layout {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        .featured-visual {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .featured-image-wrapper {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.08);
          aspect-ratio: 16/10;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        }

        .featured-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .featured-image-wrapper:hover .featured-image {
          transform: scale(1.03);
        }

        .image-overlay-glow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at center, transparent 30%, rgba(5, 8, 22, 0.4) 100%);
          pointer-events: none;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .stat-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 1rem 0.75rem;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          background: rgba(124, 58, 237, 0.05);
          border-color: rgba(124, 58, 237, 0.2);
          transform: translateY(-2px);
        }

        .stat-header {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--text-muted);
        }

        .stat-icon {
          color: var(--accent);
          display: flex;
          align-items: center;
        }

        .stat-label {
          font-size: 0.75rem;
          font-weight: 500;
          line-height: 1.1;
        }

        .stat-value {
          font-family: var(--font-title);
          font-size: 1.25rem;
          font-weight: 800;
          color: #ffffff;
        }

        .featured-details {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          text-align: left;
        }

        .project-category {
          color: var(--secondary);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.1em;
        }

        .project-title {
          font-family: var(--font-title);
          font-size: 2rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.2;
        }

        .status-badges-group {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .status-badge {
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
        }

        .badge-done {
          background: rgba(16, 185, 129, 0.1);
          color: #34d399;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .badge-prod {
          background: rgba(59, 130, 246, 0.1);
          color: #60a5fa;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .badge-real {
          background: rgba(245, 158, 11, 0.1);
          color: #fbbf24;
          border: 1px solid rgba(245, 158, 11, 0.2);
        }

        .project-description {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .features-checklist {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid rgba(255, 255, 255, 0.03);
          border-radius: 10px;
          padding: 1.25rem;
        }

        .checklist-title {
          font-family: var(--font-title);
          font-size: 0.95rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }

        .checklist-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
        }

        @media (max-width: 576px) {
          .checklist-grid {
            grid-template-columns: 1fr;
          }
        }

        .checklist-item {
          display: flex;
          align-items: start;
          gap: 0.5rem;
        }

        .check-bullet {
          color: #10b981;
          font-weight: bold;
          font-size: 0.9rem;
        }

        .feature-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .project-tech-group {
          margin-bottom: 0.5rem;
        }

        .tech-title {
          font-family: var(--font-title);
          font-size: 0.95rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.5rem;
        }

        .tech-badges-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .project-actions {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }

        @media (max-width: 576px) {
          .project-actions {
            flex-direction: column;
            align-items: stretch;
          }
        }

        .btn-explore {
          padding-left: 2rem;
          padding-right: 2rem;
        }

        .btn-github {
          border-color: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </section>
  );
};

export default FeaturedProject;
