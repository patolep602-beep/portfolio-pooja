import React from 'react';
import { FileText, Download, Eye, GraduationCap, Code2, Briefcase, Mail, Phone, MapPin } from 'lucide-react';

const Resume = () => {
  const handlePrint = () => {
    // Open a new tab with styled print view, or trigger print on the container
    const printContent = document.getElementById('visual-resume-document').innerHTML;
    const originalContent = document.body.innerHTML;
    
    // Create popup window for printing
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Pooja Patole - Resume</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              color: #333;
              padding: 40px;
              line-height: 1.5;
            }
            h1 { color: #7C3AED; margin-bottom: 5px; }
            h2 { color: #555; border-bottom: 2px solid #ddd; padding-bottom: 5px; margin-top: 25px; }
            .header-info { margin-bottom: 20px; font-size: 14px; }
            .section { margin-bottom: 20px; }
            .item-title { font-weight: bold; font-size: 16px; display: flex; justify-content: space-between; }
            .item-subtitle { font-style: italic; color: #666; margin-bottom: 5px; }
            .skills-list { display: flex; flex-wrap: wrap; gap: 10px; }
            .skill-item { background: #f0f0f0; padding: 5px 10px; border-radius: 4px; font-size: 13px; }
            ul { padding-left: 20px; }
            li { margin-bottom: 5px; }
          </style>
        </head>
        <body>
          ${printContent}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const handleDownloadMock = () => {
    // Create and download a text-based resume mock for recruiter convenience
    const resumeText = `
POOJA PATOLE
Java Full Stack Developer | Computer Science & Engineering Student
Email: patolepooja2403@gmail.com
LinkedIn: https://www.linkedin.com/in/pooja-patole-92722137b/

===================================================================
CAREER OBJECTIVE
Aspiring Java Full Stack Developer and Computer Science & Engineering student. Actively seeking internship, entry-level, and fresher opportunities to apply my technical stack, problem-solving mindset, and continuous learning attitude.

===================================================================
EDUCATION
Bachelor of Engineering in Computer Science & Engineering
Expected Graduation: 2026

===================================================================
TECHNICAL STACK
- Frontend: HTML5, CSS3, JavaScript (ES6+), React.js, Bootstrap, Tailwind CSS
- Backend: Java SE, Node.js, Express.js, JDBC
- Databases: MySQL, SQLite
- Tools: Git, GitHub, VS Code, Postman

===================================================================
PROJECTS
1. Medical Billing Management System (Full Stack)
   - Features: Patient records, invoice compiler, payment mockups, admin dashboard.
   - Stack: Java, React.js, Express.js, MySQL
2. Student Management System (Backend-Heavy)
   - Features: Student profiles, course registries, GPA compiler, prerequisite check.
   - Stack: Java, JDBC, MySQL
3. Task Management System (Frontend-Heavy)
   - Features: Kanban board, LocalStorage, deadline warning, priority levels.
   - Stack: React.js, CSS3
4. Library Management System (Core Logic)
   - Features: Book inventory indexer, borrower registry, loan logger, fine calculation.
   - Stack: Java, SQLite

===================================================================
KEY CAPABILITIES
- Designing normalized relational database schemas (MySQL, SQLite)
- Writing robust OOP backend routines in Java
- Wire framing responsive clients in React.js and CSS
- Creating and consuming REST APIs
    `;
    
    const element = document.createElement("a");
    const file = new Blob([resumeText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "Pooja_Patole_Resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <section id="resume" className="resume-section">
      <div className="bg-blob blob-pink" style={{ bottom: '10%', right: '10%' }}></div>
      <div className="container">
        <div className="section-header">
          <h2>Professional Resume</h2>
          <p>View or download my formatted summary for recruiting pipelines.</p>
        </div>

        <div className="resume-grid">
          {/* Left Panel: Preview Document Container */}
          <div className="resume-preview-panel">
            <div className="glass-card resume-preview-card">
              <div className="resume-page" id="visual-resume-document">
                
                {/* Visual Resume Header */}
                <div className="resume-header">
                  <div>
                    <h1 className="res-name">Pooja Patole</h1>
                    <p className="res-title">Java Full Stack Developer | CSE Student</p>
                  </div>
                  <div className="res-contact-info">
                    <span className="res-contact-item"><Mail size={12} /> patolepooja2403@gmail.com</span>
                    <span className="res-contact-item"><MapPin size={12} /> Pune, Maharashtra, India</span>
                  </div>
                </div>

                <hr className="res-divider" />

                {/* Visual Resume Objective */}
                <div className="res-section">
                  <h4 className="res-section-title"><GraduationCap size={14} /> Career Objective</h4>
                  <p className="res-section-text">
                    Ambitious Computer Science & Engineering student and Java Developer. Eager to join a growth-oriented engineering team to design, code, and deploy high-quality web applications using Java middleware and React frontends.
                  </p>
                </div>

                {/* Visual Resume Education */}
                <div className="res-section">
                  <h4 className="res-section-title"><GraduationCap size={14} /> Education</h4>
                  <div className="res-item">
                    <div className="res-item-header">
                      <strong>B.E. in Computer Science & Engineering</strong>
                      <span className="res-date">Expected 2026</span>
                    </div>
                    <p className="res-item-subtitle">Savitribai Phule Pune University (SPPU)</p>
                  </div>
                </div>

                {/* Visual Resume Tech Stack */}
                <div className="res-section">
                  <h4 className="res-section-title"><Code2 size={14} /> Technical Stack</h4>
                  <div className="res-skills-grid">
                    <div className="res-skills-column">
                      <strong>Languages & Backend:</strong> Java Core, Node.js, Express.js, JDBC
                    </div>
                    <div className="res-skills-column">
                      <strong>Web Frontend:</strong> React.js, JavaScript (ES6), HTML5, CSS3, Tailwind
                    </div>
                    <div className="res-skills-column">
                      <strong>Databases & Tools:</strong> MySQL, SQLite, Git, GitHub, VS Code
                    </div>
                  </div>
                </div>

                {/* Visual Resume Projects */}
                <div className="res-section">
                  <h4 className="res-section-title"><Briefcase size={14} /> Academic Projects</h4>
                  
                  <div className="res-item">
                    <div className="res-item-header">
                      <strong>🏥 Medical Billing Management System</strong>
                      <span className="res-date">Completed</span>
                    </div>
                    <p className="res-section-text">
                      Designed and built a clinic billing system using a React frontend, Node backend, and MySQL database to automate invoicing, invoice printing, patient profiles, and collection reports.
                    </p>
                  </div>

                  <div className="res-item" style={{ marginTop: '0.5rem' }}>
                    <div className="res-item-header">
                      <strong>🏫 Student Management System</strong>
                      <span className="res-date">Completed</span>
                    </div>
                    <p className="res-section-text">
                      Created a database application in Java utilizing JDBC to register student profiles, catalog courses, compute GPAs, and validate prerequisite checks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Actions and Highlights */}
          <div className="resume-actions-panel">
            <div className="glass-card resume-actions-card">
              <h3 className="card-title-accent">Recruiter Quick Access</h3>
              <p className="actions-card-desc">
                Need a copy of my resume for your ATS platform or tracking workflow? You can view a printable version directly in your browser or download a text representation.
              </p>

              <div className="action-buttons-list">
                <button onClick={handleDownloadMock} className="btn btn-primary btn-action-item">
                  <Download size={18} />
                  <span>Download Text Resume</span>
                </button>
                <button onClick={handlePrint} className="btn btn-secondary btn-action-item">
                  <Eye size={18} />
                  <span>View Printable Web Resume</span>
                </button>
              </div>

              <div className="resume-bullets-list">
                <h4 className="bullets-title">Key Resume Highlights:</h4>
                <ul className="bullets-items">
                  <li>Strong foundations in Core Java OOP and memory models.</li>
                  <li>Hands-on frontend experience building React applications.</li>
                  <li>Relational database normalization and SQL query design.</li>
                  <li>Engineering student focused on writing maintainable, clean code.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .resume-section {
          background-color: rgba(5, 8, 22, 0.2);
        }

        .resume-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 2.5rem;
          align-items: start;
        }

        @media (max-width: 992px) {
          .resume-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .resume-preview-panel {
          width: 100%;
        }

        .resume-preview-card {
          padding: 1rem;
          background: #ffffff;
          color: #111827;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
          transition: transform 0.3s ease;
          overflow: hidden;
        }

        .resume-preview-card:hover {
          transform: translateY(-2px);
          border-color: rgba(124, 58, 237, 0.4);
        }

        .resume-page {
          background: #ffffff;
          padding: 2.5rem;
          text-align: left;
          min-height: 600px;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          border-radius: 8px;
        }

        @media (max-width: 576px) {
          .resume-page {
            padding: 1.25rem;
          }
        }

        .res-name {
          font-family: var(--font-title);
          font-size: 1.8rem;
          font-weight: 850;
          color: #7C3AED;
          margin-bottom: 0.25rem;
        }

        .res-title {
          font-size: 0.95rem;
          font-weight: 600;
          color: #4b5563;
        }

        .res-contact-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          font-size: 0.8rem;
          color: #6b7280;
        }

        .res-contact-item {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .res-divider {
          border: none;
          height: 1px;
          background-color: #e5e7eb;
        }

        .res-section {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .res-section-title {
          font-family: var(--font-title);
          font-size: 0.9rem;
          font-weight: 700;
          color: #1f2937;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 0.25rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .res-section-text {
          font-size: 0.85rem;
          color: #4b5563;
          line-height: 1.5;
        }

        .res-item-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.875rem;
          color: #1f2937;
        }

        .res-item-subtitle {
          font-size: 0.8rem;
          color: #6b7280;
          font-style: italic;
        }

        .res-date {
          font-size: 0.8rem;
          color: #9ca3af;
          font-weight: 500;
        }

        .res-skills-grid {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          font-size: 0.85rem;
          color: #4b5563;
        }

        .res-skills-column strong {
          color: #1f2937;
        }

        .resume-actions-panel {
          width: 100%;
        }

        .resume-actions-card {
          padding: 2.25rem;
          text-align: left;
          height: 100%;
        }

        .actions-card-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .action-buttons-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .btn-action-item {
          width: 100%;
        }

        .resume-bullets-list {
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 1.5rem;
        }

        .bullets-title {
          font-family: var(--font-title);
          font-size: 1rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }

        .bullets-items {
          padding-left: 1.25rem;
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .bullets-items li {
          margin-bottom: 0.4rem;
        }
      `}</style>
    </section>
  );
};

export default Resume;
