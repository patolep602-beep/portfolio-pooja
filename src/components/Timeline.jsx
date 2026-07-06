import React from 'react';
import { Calendar, Code, Database, Layout, Globe, Star } from 'lucide-react';

const Timeline = () => {
  const milestones = [
    {
      year: "2024",
      title: "Started Programming",
      description: "Began my CS journey writing first scripts, understanding basic syntax, logic structures, and fundamental algorithms in C and Java.",
      icon: <Calendar size={18} />,
      color: "var(--accent)"
    },
    {
      year: "2025",
      title: "Java Development Deep Dive",
      description: "Learned core OOP concepts, exception handling, multithreading, collections framework, file handling, and database connectivity with JDBC.",
      icon: <Code size={18} />,
      color: "var(--primary)"
    },
    {
      year: "2025",
      title: "Frontend Engineering",
      description: "Mastered responsive layouts with HTML5 & CSS3, interactive scripting using JavaScript (ES6+), and single page apps with React.js.",
      icon: <Layout size={18} />,
      color: "var(--secondary)"
    },
    {
      year: "2025",
      title: "Backend Development",
      description: "Focused on API design. Explored HTTP protocols, building backend web servers, Node.js, Express.js, and integrating MySQL database layers.",
      icon: <Database size={18} />,
      color: "var(--accent)"
    },
    {
      year: "2025",
      title: "Full Stack Integration",
      description: "Bridged layers to build full stack web apps. Handled state management, API requests/responses, JSON parsing, and CORS policy configuration.",
      icon: <Globe size={18} />,
      color: "var(--primary)"
    },
    {
      year: "2025",
      title: "Building Real World Solutions",
      description: "Implemented enterprise-like applications such as the Medical Billing System, verifying end-to-end data integrity and administrative workflows.",
      icon: <Star size={18} />,
      color: "var(--secondary)"
    }
  ];

  return (
    <section id="timeline" className="timeline-section">
      <div className="container">
        <div className="section-header">
          <h2>Learning Timeline</h2>
          <p>My structured path to acquiring full stack competencies and putting them into practice.</p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          {milestones.map((milestone, idx) => (
            <div 
              key={idx} 
              className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}
            >
              <div 
                className="timeline-icon-box" 
                style={{ 
                  backgroundColor: 'rgba(5, 8, 22, 0.9)', 
                  borderColor: milestone.color,
                  boxShadow: `0 0 15px ${milestone.color}40`
                }}
              >
                <div style={{ color: milestone.color }}>
                  {milestone.icon}
                </div>
              </div>
              
              <div className="timeline-content-wrapper">
                <div className="glass-card timeline-card">
                  <span className="timeline-year" style={{ color: milestone.color }}>
                    {milestone.year}
                  </span>
                  <h3 className="timeline-title">{milestone.title}</h3>
                  <p className="timeline-desc">{milestone.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .timeline-section {
          background-color: rgba(5, 8, 22, 0.2);
        }

        .timeline-container {
          position: relative;
          max-width: 1000px;
          margin: 0 auto;
          padding: 2rem 0;
        }

        .timeline-line {
          position: absolute;
          width: 4px;
          background: linear-gradient(to bottom, var(--accent) 0%, var(--primary) 50%, var(--secondary) 100%);
          top: 0;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 99px;
          opacity: 0.3;
        }

        @media (max-width: 768px) {
          .timeline-line {
            left: 20px;
          }
        }

        .timeline-item {
          display: flex;
          justify-content: flex-end;
          width: 50%;
          padding: 2rem;
          position: relative;
          box-sizing: border-box;
        }

        .timeline-item.left {
          align-self: flex-start;
          justify-content: flex-start;
          left: 0;
        }

        .timeline-item.right {
          align-self: flex-end;
          justify-content: flex-start;
          left: 50%;
        }

        @media (max-width: 768px) {
          .timeline-item {
            width: 100%;
            left: 0 !important;
            padding-left: 55px;
            padding-right: 0;
            padding-top: 1.5rem;
            padding-bottom: 1.5rem;
          }
        }

        .timeline-icon-box {
          position: absolute;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 2px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          top: 50%;
          transform: translateY(-50%);
        }

        .timeline-item.left .timeline-icon-box {
          right: -22px;
        }

        .timeline-item.right .timeline-icon-box {
          left: -22px;
        }

        @media (max-width: 768px) {
          .timeline-icon-box {
            left: 0px !important;
            top: 1.5rem;
            transform: none;
          }
        }

        .timeline-content-wrapper {
          width: 100%;
          padding: 0 1rem;
        }

        .timeline-item.left .timeline-content-wrapper {
          padding-right: 2rem;
        }

        .timeline-item.right .timeline-content-wrapper {
          padding-left: 2rem;
        }

        @media (max-width: 768px) {
          .timeline-content-wrapper {
            padding: 0 !important;
          }
        }

        .timeline-card {
          padding: 1.75rem;
          transition: transform 0.3s ease;
        }

        .timeline-card:hover {
          transform: translateY(-3px) scale(1.01);
        }

        .timeline-year {
          font-family: var(--font-title);
          font-size: 1.25rem;
          font-weight: 800;
          display: block;
          margin-bottom: 0.5rem;
        }

        .timeline-title {
          font-family: var(--font-title);
          font-size: 1.15rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }

        .timeline-desc {
          font-size: 0.925rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
};

export default Timeline;
