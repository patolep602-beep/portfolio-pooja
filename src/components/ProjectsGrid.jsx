import React from 'react';
import { ExternalLink, Eye } from 'lucide-react';

import medicalImg from '../assets/project_medical.png';
import studentImg from '../assets/project_student.png';
import taskImg from '../assets/project_task.png';
import libraryImg from '../assets/project_library.png';

const ProjectsGrid = ({ onExplore }) => {
  const projects = [
    {
      title: "Medical Billing Management System",
      category: "Healthcare / Full Stack",
      img: medicalImg,
      tech: ["Java", "React.js", "Node.js", "Express.js", "MySQL"],
      desc: "An enterprise healthcare billing platform that handles invoice generation, payment logs, patient accounts, and administrative analytics dashboards.",
      github: "https://github.com/pooja-patole"
    },
    {
      title: "Student Management System",
      category: "Education / Backend-Heavy",
      img: studentImg,
      tech: ["Java", "JDBC", "MySQL", "Swing/Console UI"],
      desc: "A software application for managing student enrollment, registrations, coursework schedules, grading transcripts, and fee structure tracking.",
      github: "https://github.com/pooja-patole"
    },
    {
      title: "Task Management System",
      category: "Productivity / Frontend-Heavy",
      img: taskImg,
      tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Git"],
      desc: "A responsive team collaboration canvas featuring interactive Kanban boards, task assignments, deadline schedules, and category filters.",
      github: "https://github.com/pooja-patole"
    },
    {
      title: "Library Management System",
      category: "Database / Core Logic",
      img: libraryImg,
      tech: ["Java", "SQLite", "Object-Oriented Design"],
      desc: "An inventory tracking solution for book catalogs, circulation logs, borrower profiles, due date warnings, and overdue fines calculations.",
      github: "https://github.com/pooja-patole"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <h2>All Projects</h2>
          <p>Explore my portfolio of applications built on Java and web technologies.</p>
        </div>

        <div className="projects-grid-container">
          {projects.map((project, idx) => (
            <div key={idx} className="glass-card project-card-item">
              <div className="project-card-image-box">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="project-card-image" 
                />
                <div className="project-card-hover-overlay">
                  <button onClick={() => onExplore(idx)} className="btn-explore-overlay">
                    <Eye size={20} />
                    <span>View Case Study</span>
                  </button>
                </div>
                <span className="project-card-category">{project.category}</span>
              </div>

              <div className="project-card-body">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.desc}</p>
                
                <div className="project-card-tech-list">
                  {project.tech.map((t, tIdx) => (
                    <span key={tIdx} className="project-card-tech-badge">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-card-actions">
                  <button 
                    onClick={() => onExplore(idx)} 
                    className="btn-card btn-card-primary"
                  >
                    <span>Details</span>
                  </button>
                  
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-card btn-card-secondary"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .projects-section {
          position: relative;
        }

        .projects-grid-container {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        @media (max-width: 992px) {
          .projects-grid-container {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .project-card-item {
          padding: 0;
          display: flex;
          flex-direction: column;
          border-radius: 12px;
          height: 100%;
        }

        .project-card-image-box {
          position: relative;
          aspect-ratio: 16/9;
          width: 100%;
          overflow: hidden;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .project-card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .project-card-item:hover .project-card-image {
          transform: scale(1.03);
        }

        .project-card-hover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(5, 8, 22, 0.8);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 2;
        }

        .project-card-image-box:hover .project-card-hover-overlay {
          opacity: 1;
        }

        .btn-explore-overlay {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          border: none;
          color: white;
          padding: 0.6rem 1.25rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transform: translateY(10px);
          transition: all 0.3s ease;
        }

        .project-card-image-box:hover .btn-explore-overlay {
          transform: translateY(0);
        }

        .project-card-category {
          position: absolute;
          bottom: 1rem;
          left: 1rem;
          background: rgba(5, 8, 22, 0.7);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ffffff;
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
          z-index: 1;
        }

        .project-card-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          text-align: left;
        }

        .project-card-title {
          font-family: var(--font-title);
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }

        .project-card-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1.25rem;
          flex-grow: 1;
        }

        .project-card-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1.5rem;
        }

        .project-card-tech-badge {
          background: rgba(124, 58, 237, 0.05);
          border: 1px solid rgba(124, 58, 237, 0.15);
          color: #c084fc;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .project-card-actions {
          display: flex;
          gap: 0.75rem;
          margin-top: auto;
        }

        .btn-card {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.6rem;
          border-radius: 8px;
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          text-decoration: none;
        }

        .btn-card-primary {
          background: rgba(255, 255, 255, 0.03);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .btn-card-primary:hover {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          border-color: transparent;
        }

        .btn-card-secondary {
          background: transparent;
          color: var(--text-secondary);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .btn-card-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
          color: white;
          border-color: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </section>
  );
};

export default ProjectsGrid;
