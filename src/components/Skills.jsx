import React from 'react';
import { CheckCircle2, Server, Layout, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const skillProgress = [
    { name: "Java (Core & JDBC)", level: 85 },
    { name: "HTML5 / CSS3 (Responsive Design)", level: 90 },
    { name: "JavaScript (ES6+)", level: 80 },
    { name: "React.js (Component State, Hooks)", level: 75 },
    { name: "MySQL (Relational Schema Design)", level: 80 }
  ];

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Layout size={20} className="skill-cat-icon text-purple" />,
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap", "Tailwind CSS"]
    },
    {
      title: "Backend Development",
      icon: <Server size={20} className="skill-cat-icon text-accent" />,
      skills: ["Java (OOP)", "Node.js", "Express.js", "RESTful APIs", "JDBC"]
    },
    {
      title: "Database Management",
      icon: <Database size={20} className="skill-cat-icon text-secondary" />,
      skills: ["MySQL", "SQLite", "SQL Queries", "Schema Design"]
    },
    {
      title: "Developer Tools",
      icon: <Wrench size={20} className="skill-cat-icon text-purple" />,
      skills: ["Git", "GitHub", "VS Code", "npm", "Postman"]
    }
  ];

  const buildCapabilities = [
    "Medical Billing Systems",
    "Business Management Systems",
    "Inventory Management Systems",
    "Admin Dashboards",
    "Full Stack Web Applications",
    "Responsive Websites",
    "REST APIs & Integrations"
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <h2>Tech Stack & Capabilities</h2>
          <p>Proficiencies, technologies I use, and solutions I can deliver.</p>
        </div>

        <div className="skills-grid">
          {/* Column 1: Categories & Badges */}
          <div className="skills-left-col">
            <h3 className="sub-title">Technologies</h3>
            <div className="categories-grid">
              {skillCategories.map((cat, idx) => (
                <div key={idx} className="glass-card skill-category-card">
                  <div className="skill-category-header">
                    {cat.icon}
                    <h4>{cat.title}</h4>
                  </div>
                  <div className="skills-badge-list">
                    {cat.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="tech-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Progress & Deliverables */}
          <div className="skills-right-col">
            <div className="glass-card progress-skills-card">
              <h3 className="sub-title-card">Proficiency Ratings</h3>
              <div className="ratings-list">
                {skillProgress.map((skill, idx) => (
                  <div key={idx} className="skill-progress-item">
                    <div className="skill-progress-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="progress-bar-track">
                      <div 
                        className="progress-bar-fill" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card capabilities-card">
              <h3 className="sub-title-card text-gradient-cap">I Can Build</h3>
              <div className="capabilities-list">
                {buildCapabilities.map((cap, idx) => (
                  <div key={idx} className="capability-item">
                    <CheckCircle2 size={18} className="cap-check" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .skills-section {
          position: relative;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 2.5rem;
        }

        @media (max-width: 992px) {
          .skills-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .sub-title {
          font-family: var(--font-title);
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1.5rem;
        }

        .sub-title-card {
          font-family: var(--font-title);
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1.5rem;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }

        @media (max-width: 576px) {
          .categories-grid {
            grid-template-columns: 1fr;
          }
        }

        .skill-category-card {
          padding: 1.5rem;
          height: 100%;
        }

        .skill-category-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 0.75rem;
        }

        .skill-category-header h4 {
          font-family: var(--font-title);
          font-size: 1.05rem;
          font-weight: 700;
          color: #ffffff;
        }

        .skill-cat-icon {
          flex-shrink: 0;
        }

        .text-purple { color: var(--primary); }
        .text-accent { color: var(--accent); }
        .text-secondary { color: var(--secondary); }

        .skills-badge-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tech-badge {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-secondary);
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          font-size: 0.825rem;
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .tech-badge:hover {
          background: rgba(124, 58, 237, 0.1);
          border-color: rgba(124, 58, 237, 0.3);
          color: #ffffff;
          transform: translateY(-1px);
        }

        .skills-right-col {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .progress-skills-card, .capabilities-card {
          padding: 2rem;
        }

        .ratings-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .skill-progress-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .skill-progress-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
          font-weight: 500;
        }

        .skill-name {
          color: var(--text-primary);
        }

        .skill-level {
          color: var(--secondary);
          font-weight: 700;
        }

        .capabilities-card {
          border-left: 4px solid var(--accent);
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(5, 8, 22, 0.5));
        }

        .capabilities-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        @media (max-width: 576px) {
          .capabilities-list {
            grid-template-columns: 1fr;
          }
        }

        .capability-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .cap-check {
          color: #10b981;
          flex-shrink: 0;
        }
      `}</style>
    </section>
  );
};

export default Skills;
