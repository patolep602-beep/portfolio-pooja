import React from 'react';
import { BookOpen, Code, Brain, Milestone, Terminal } from 'lucide-react';

const About = () => {
  const learningProgress = [
    {
      title: "Computer Science & Engineering Degree",
      stage: "CSE Student",
      status: "In Progress",
      progress: 75,
      description: "Acquiring strong foundation in Data Structures, Algorithms, Database Management Systems, and Software Engineering principles.",
      icon: <BookOpen size={20} className="card-icon-color" />
    },
    {
      title: "Java Full Stack Development Training",
      stage: "Core & Advanced Java, Web Technologies",
      status: "Active Learning",
      progress: 90,
      description: "Comprehensive hands-on training covering Java SE/EE, Spring framework, Hibernate, RESTful APIs, and frontend integration.",
      icon: <Terminal size={20} className="card-icon-color" />
    },
    {
      title: "Practical Web Technologies",
      stage: "HTML, CSS, JS, React.js, Databases",
      status: "Building Projects",
      progress: 80,
      description: "Developing responsive client interfaces, state management in React, and integrating with Node/Express backends and SQL databases.",
      icon: <Code size={20} className="card-icon-color" />
    }
  ];

  const badges = [
    "Object-Oriented Programming (OOP)",
    "Java Database Connectivity (JDBC)",
    "Relational Databases (MySQL)",
    "Web Application Architecture",
    "RESTful API Development",
    "Responsive Frontend Design",
    "Problem Solving",
    "Version Control (Git)"
  ];

  return (
    <section id="about" className="about-section">
      <div className="bg-blob blob-pink"></div>
      <div className="container">
        <div className="section-header">
          <h2>About Me</h2>
          <p>My academic foundation, development journey, and what drives my code.</p>
        </div>

        <div className="about-grid">
          <div className="about-info-panel">
            <div className="glass-card objective-card">
              <h3 className="card-title-accent">Career Objective</h3>
              <p className="objective-text">
                Aspiring <strong>Java Full Stack Developer</strong> and Computer Science & Engineering student. I am dedicated to bridging academic theoretical foundations with practical, industry-standard software implementations. Actively seeking internship, entry-level, and fresher opportunities to apply my technical stack, problem-solving mindset, and continuous learning attitude.
              </p>
            </div>

            <div className="glass-card summary-card">
              <h3 className="card-title-accent">Professional Summary</h3>
              <p className="summary-text">
                During my academic journey in Computer Science & Engineering, I discovered my passion for building robust software applications. This led me to dive deep into the Java ecosystem. I'm focusing my growth on writing clean, object-oriented code, designing database schemas, and wiring backend REST APIs to modern React user interfaces. 
              </p>
              <p className="summary-text" style={{ marginTop: '1rem' }}>
                I thrive on solving bugs, understanding how complex systems connect, and constantly leveling up my skills. I approach every challenge as a learning opportunity to write better, more efficient code.
              </p>
            </div>

            <div className="badges-container">
              <h4 className="badges-title">Core Competencies</h4>
              <div className="badges-list">
                {badges.map((badge, idx) => (
                  <span key={idx} className="badge badge-purple">
                    <Brain size={14} />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-progress-panel">
            <h3 className="panel-title-primary">Learning & Progress</h3>
            <div className="progress-cards-list">
              {learningProgress.map((item, idx) => (
                <div key={idx} className="glass-card progress-item-card">
                  <div className="progress-card-header">
                    <div className="progress-icon-wrapper">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="progress-card-title">{item.title}</h4>
                      <p className="progress-card-stage">{item.stage}</p>
                    </div>
                  </div>
                  <p className="progress-card-desc">{item.description}</p>
                  
                  <div className="progress-bar-container">
                    <div className="progress-bar-header">
                      <span className="progress-status">{item.status}</span>
                      <span className="progress-percentage">{item.progress}%</span>
                    </div>
                    <div className="progress-bar-track">
                      <div 
                        className="progress-bar-fill" 
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          position: relative;
          background-color: rgba(5, 8, 22, 0.4);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 2.5rem;
        }

        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .about-info-panel {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .objective-card, .summary-card {
          border-left: 4px solid var(--primary);
        }

        .objective-card {
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.05), rgba(5, 8, 22, 0.5));
        }

        .card-title-accent {
          font-family: var(--font-title);
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }

        .objective-text, .summary-text {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .objective-text strong {
          color: #ffffff;
        }

        .panel-title-primary {
          font-family: var(--font-title);
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1.5rem;
        }

        .badges-container {
          margin-top: 1rem;
        }

        .badges-title {
          font-family: var(--font-title);
          font-size: 1.1rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1rem;
        }

        .badges-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .progress-cards-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .progress-item-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .progress-card-header {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .progress-icon-wrapper {
          width: 42px;
          height: 42px;
          border-radius: 8px;
          background: rgba(124, 58, 237, 0.1);
          border: 1px solid rgba(124, 58, 237, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .card-icon-color {
          color: var(--secondary);
        }

        .progress-card-title {
          font-family: var(--font-title);
          font-size: 1.05rem;
          font-weight: 700;
          color: #ffffff;
        }

        .progress-card-stage {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .progress-card-desc {
          font-size: 0.925rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .progress-bar-container {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .progress-bar-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .progress-status {
          color: var(--accent);
        }

        .progress-percentage {
          color: #ffffff;
        }

        .progress-bar-track {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 999px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          border-radius: 999px;
          transition: width 1s ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default About;
