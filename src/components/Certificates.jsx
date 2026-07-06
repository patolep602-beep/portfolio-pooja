import React from 'react';
import { Award, ShieldCheck, Hourglass, ArrowUpRight } from 'lucide-react';

const Certificates = () => {
  return (
    <section id="certificates" className="certificates-section">
      <div className="bg-blob blob-blue" style={{ top: '30%', left: '10%' }}></div>
      <div className="container">
        <div className="section-header">
          <h2>Certifications & Achievements</h2>
          <p>Validating my software development competency and learning track.</p>
        </div>

        <div className="certificates-container">
          <div className="glass-card certificates-card">
            <div className="certificates-layout">
              {/* Left Side: Featured Certificate Placeholder */}
              <div className="featured-cert-card">
                <div className="cert-badge-glow">
                  <Award size={48} className="cert-icon-glow" />
                </div>
                <div className="cert-info">
                  <span className="cert-status-badge">
                    <Hourglass size={14} />
                    <span>In Progress / Upcoming</span>
                  </span>
                  <h3 className="cert-title">Oracle Certified Associate: Java SE Programmer</h3>
                  <p className="cert-issuer">Oracle Academy / Self-Preparation</p>
                  <p className="cert-description">
                    Currently studying core Java programming structures, inheritance hierarchies, exception patterns, API classes, and memory garbage collection profiles to achieve official Oracle credential status.
                  </p>
                  
                  <div className="cert-checklist">
                    <div className="cert-check-item">
                      <ShieldCheck size={16} className="cert-check-icon" />
                      <span>Java OOP & Class Design Rules</span>
                    </div>
                    <div className="cert-check-item">
                      <ShieldCheck size={16} className="cert-check-icon" />
                      <span>Exception Handling Patterns</span>
                    </div>
                    <div className="cert-check-item">
                      <ShieldCheck size={16} className="cert-check-icon" />
                      <span>Collections & Lambda Syntax</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Learning Roadmap & Certificates Message */}
              <div className="cert-learning-notes">
                <h4 className="notes-title">Continuous Learning Roadmap</h4>
                <p className="notes-text">
                  In the developer space, certification represents active dedication to excellence. As part of my final CSE cycles and development training, I am targeting official courses to validate my skills.
                </p>

                <div className="roadmap-future-cards">
                  <div className="future-cert-item">
                    <span className="future-bullet">1</span>
                    <div>
                      <h5>Java Full Stack Developer Training</h5>
                      <p>Currently pursuing professional developer curriculum.</p>
                    </div>
                  </div>
                  <div className="future-cert-item">
                    <span className="future-bullet">2</span>
                    <div>
                      <h5>AWS Certified Cloud Practitioner</h5>
                      <p>Planned for late 2025 to validate cloud hosting concepts.</p>
                    </div>
                  </div>
                </div>

                <div className="cert-disclaimer-box">
                  <p className="disclaimer-text">
                    ⭐ Certificates will be added to this showcase soon as I complete my ongoing certification exams.
                  </p>
                </div>

                <div className="cert-actions">
                  <button className="btn btn-secondary btn-cert-view" disabled>
                    <span>View All Certificates</span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .certificates-section {
          position: relative;
        }

        .certificates-card {
          padding: 3rem;
          border-color: rgba(59, 130, 246, 0.15);
          background: linear-gradient(135deg, rgba(10, 12, 30, 0.5) 0%, rgba(5, 8, 22, 0.7) 100%);
        }

        @media (max-width: 768px) {
          .certificates-card {
            padding: 2rem 1.5rem;
          }
        }

        .certificates-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3.5rem;
          align-items: center;
        }

        @media (max-width: 992px) {
          .certificates-layout {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        .featured-cert-card {
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          position: relative;
          text-align: left;
          border-top: 4px solid var(--accent);
        }

        .cert-badge-glow {
          width: 80px;
          height: 80px;
          border-radius: 20px;
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 25px rgba(59, 130, 246, 0.25);
        }

        .cert-icon-glow {
          color: var(--accent);
          animation: float 4s infinite ease-in-out;
        }

        .cert-info {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .cert-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          align-self: flex-start;
          background: rgba(245, 158, 11, 0.08);
          border: 1px solid rgba(245, 158, 11, 0.2);
          color: #fbbf24;
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .cert-title {
          font-family: var(--font-title);
          font-size: 1.35rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.3;
        }

        .cert-issuer {
          font-size: 0.9rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .cert-description {
          font-size: 0.925rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .cert-checklist {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .cert-check-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .cert-check-icon {
          color: var(--accent);
        }

        .cert-learning-notes {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          text-align: left;
        }

        .notes-title {
          font-family: var(--font-title);
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
        }

        .notes-text {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .roadmap-future-cards {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .future-cert-item {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid rgba(255, 255, 255, 0.03);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .future-bullet {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(168, 85, 247, 0.1);
          border: 1px solid rgba(168, 85, 247, 0.2);
          color: var(--secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
          flex-shrink: 0;
        }

        .future-cert-item h5 {
          font-family: var(--font-title);
          font-size: 0.95rem;
          font-weight: 700;
          color: #ffffff;
        }

        .future-cert-item p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .cert-disclaimer-box {
          background: rgba(124, 58, 237, 0.04);
          border: 1px dashed rgba(124, 58, 237, 0.25);
          border-radius: 8px;
          padding: 1rem;
        }

        .disclaimer-text {
          font-size: 0.9rem;
          color: #c084fc;
          font-weight: 500;
          line-height: 1.4;
        }

        .btn-cert-view {
          opacity: 0.5;
          cursor: not-allowed;
          font-size: 0.9rem;
        }
      `}</style>
    </section>
  );
};

export default Certificates;
