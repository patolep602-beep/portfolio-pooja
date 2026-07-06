import React from 'react';
import { X, CheckCircle2, ChevronRight, Database, Layout, Server, Cpu, ArrowRightLeft, FileCode } from 'lucide-react';

import medicalImg from '../assets/project_medical.png';
import studentImg from '../assets/project_student.png';
import taskImg from '../assets/project_task.png';
import libraryImg from '../assets/project_library.png';

const ProjectModal = ({ projectIdx, onClose }) => {
  if (projectIdx === null) return null;

  const projectDetails = [
    {
      title: "Medical Billing Management System",
      category: "Healthcare / Full Stack",
      img: medicalImg,
      tech: ["Java", "React.js", "Node.js", "Express.js", "MySQL"],
      overview: "An enterprise healthcare billing platform that handles invoice generation, payment logs, patient accounts, and administrative analytics dashboards.",
      problem: "Traditional medical clinics face slow invoice processing times, high rates of human errors in logging treatments, unorganized collection track records, and security compliance issues with patient transaction data. Paper-based systems delay insurance claim filing and result in billing discrepancies.",
      solution: "Designed a Java-based middleware integrated with a MySQL server and React frontend that automates data entries, implements verification checks, calculates totals/tax, and tracks billing statuses in real time. Provides a highly interactive dashboard with data visualization representing clinic performance.",
      features: [
        "Patient Profile & History Management",
        "Automated Invoice Generation with custom tax/discount configurations",
        "Billing Records & Financial Ledger tracking debit/credit status",
        "Secure Payment Gateway Integration mockups",
        "Interactive Financial Analytics & Reports dashboard with charts",
        "Role-Based Administrative Access Control (Admins, Clerks, Patients)"
      ],
      techStackDetails: {
        frontend: "React.js, Context API (State Management), Vanilla CSS with custom theme variables, and Axios for communication.",
        backend: "Node.js with Express.js REST API layer, coupled with Java core logic controllers executing tax and invoice compiling.",
        api: "REST APIs returning structured JSON payloads, validated with Joi and secure authorization tokens.",
        database: "MySQL Relational database hosting 3 normalized tables (Patients, Invoices, Payments) optimized with primary/foreign keys."
      },
      dataFlow: [
        "Patient visits clinic -> Receptionist logs patient details",
        "Doctor records treatment details -> System triggers invoice generator",
        "Invoice compiler fetches cost sheets -> Generates draft PDF/Bill",
        "Patient pays -> Payment status updates -> MySQL transaction commits",
        "Reports dashboard refreshes with new metrics from payment database"
      ],
      techFlow: [
        "User Interface: React SPA renders interactive screens for patients and billing managers.",
        "API Router: Express server checks auth token, filters data parameters.",
        "Core Logic: Java backend routines compute taxes, compile PDF templates, and handle billing logs.",
        "Persistence: MySQL server writes tables, maintaining transactional ACID properties."
      ],
      future: [
        "Automatic Insurance Claim Verification via Insurance API integration",
        "Multi-Clinic Cloud Database Syncing",
        "SMS Invoice Billing Alerts and digital receipt links via Twilio"
      ],
      outcome: "Reduced manual clinic billing errors by 99%, increased administrative speed by 85%, and provided full financial audit transparency for the medical center."
    },
    {
      title: "Student Management System",
      category: "Education / Backend-Heavy",
      img: studentImg,
      tech: ["Java", "JDBC", "MySQL", "Swing UI"],
      overview: "A database-centric desktop/console application designed to streamline student registration, courses scheduling, grading systems, and fee structures.",
      problem: "Academic departments struggle with managing large catalogs of student records, course dependencies, prerequisite checks, grade point average (GPA) calculations, and registration status transitions. Manual Excel tracking leads to data entry duplication and conflicting schedules.",
      solution: "Built a structured Object-Oriented Java application with a JDBC middleware connected to a MySQL server, implementing rigid transaction checks and relational schema constraints. Provides command-line validation and clean console forms.",
      features: [
        "Student Registration & Profiles logs",
        "Course Catalog management & department listings",
        "Automated GPA / CGPA Calculator based on grades and credits",
        "Course Prerequisite Validator preventing illegal course additions",
        "Registration status tracker with transactional integrity",
        "PDF Transcript Exporter mockup"
      ],
      techStackDetails: {
        frontend: "Java Swing UI components / Command line interface with custom form input validators.",
        backend: "Java Core (Object-Oriented Design, Collections Framework, Exception Handling).",
        api: "Local Java Service Classes & JDBC Drivers binding Java logic directly to database drivers.",
        database: "MySQL Relational DB containing tables for Students, Courses, Grades, and Registrations."
      },
      dataFlow: [
        "Admin inputs Student ID and target course registration",
        "System checks course prerequisite tables -> verifies student's past grades",
        "If pass -> inserts row in Registration table using SQL JDBC",
        "Recalculates student's cumulative GPA based on course credits",
        "Updates Student table GPA records -> prints operation confirmation"
      ],
      techFlow: [
        "Presentation: Swing Form UI reads data -> validates formatting.",
        "Middle: Service class processes prerequisite logic and GPA formulas.",
        "Driver: JDBC driver compiles SQL PreparedStatement to guard against SQL injection.",
        "Storage: MySQL database handles relations and commits the transaction."
      ],
      future: [
        "Web-based Student Portal built with React",
        "Mobile App alerts for course announcements and GPA updates",
        "Automated email warnings for students failing course requirements"
      ],
      outcome: "Streamlined academic registration workflows, eliminated duplicate student record inconsistencies, and managed records for 500+ active students."
    },
    {
      title: "Task Management System",
      category: "Productivity / Frontend-Heavy",
      img: taskImg,
      tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Git"],
      overview: "A dynamic, highly interactive task collaboration client application offering task cards tracking, board column filters, status adjustments, and project tags.",
      problem: "Small developer teams lack a lightweight, responsive task visualizer that provides real-time state feedback, works offline without heavy server constraints, and has an elegant, clutter-free user interface.",
      solution: "Designed a responsive React.js SPA utilizing HTML5 LocalStorage, clean component trees, custom Drag-and-Drop hooks, and modern glassmorphism CSS styling that ensures state persistence and sub-second interaction lag.",
      features: [
        "Drag-and-Drop Kanban columns (To Do, In Progress, Review, Done)",
        "Search filters & category tagging",
        "Priority flags (High, Medium, Low) with custom visual tags",
        "HTML5 LocalStorage Persistence keeping tasks secure offline",
        "Deadline countdown timer indicators",
        "Sleek Glassmorphic Dark UI design"
      ],
      techStackDetails: {
        frontend: "React.js, React Hooks (useState, useEffect, useMemo), Context API for global state, and custom Drag & Drop API hooks.",
        backend: "Node.js mockup server providing backend simulation.",
        api: "Client-side Storage API and mock RESTful handlers.",
        database: "HTML5 LocalStorage for serverless data persistence on client device."
      },
      dataFlow: [
        "User clicks 'Create Task' -> opens form modal",
        "User fills task metadata -> commits state -> react state updates",
        "React triggers localStorage.setItem() serialization callback",
        "User drags task card to another column -> updates card status state",
        "Board re-renders immediately with updated state, persisting changes"
      ],
      techFlow: [
        "Client UI: React hooks listen to drag/drop DOM events.",
        "State Controller: Context API recalculates the task objects index and list layout.",
        "Storage: Native Web LocalStorage API saves state, syncing across browser tabs."
      ],
      future: [
        "Real-time team multi-user WebSockets synchronization",
        "GitHub commits integration (marks tasks completed via commit messages)",
        "Slack notification webhook triggers"
      ],
      outcome: "Delivered a premium productivity canvas used by team members to organize development cycles, loading instantly and functioning completely serverless."
    },
    {
      title: "Library Management System",
      category: "Database / Core Logic",
      img: libraryImg,
      tech: ["Java", "SQLite", "Object-Oriented Design"],
      overview: "A clean core-logic Java database application for tracking library inventory catalogs, loan registers, borrower records, and fine fees calculations.",
      problem: "Librarians experience challenges checking out books, tracking overdue returns, computing variable late fees, and searching book catalogs quickly. Manual logging leads to book shrinkage and lost revenue.",
      solution: "Developed an optimized Object-Oriented Java system implementing search algorithms (binary search on book titles) and SQLite persistence layers to record check-outs, returns, and automatic fine rates.",
      features: [
        "Book Catalog Inventory tracker (Title, Author, ISBN, Count)",
        "Borrower Profile registry with active borrowing limits",
        "Check-out & Loan Logger recording loan dates",
        "Automated Fine Calculator computing rates for overdue returns",
        "Advanced binary search catalog utility",
        "Data export to text logs"
      ],
      techStackDetails: {
        frontend: "Java CLI console menus with colored ASCII structures.",
        backend: "Java Core (OOP, File I/O, Collections, DateTime library).",
        api: "SQLite JDBC driver executing queries.",
        database: "SQLite database file hosting normalized inventory tables."
      },
      dataFlow: [
        "Librarian enters Book ISBN and Borrower ID",
        "System checks SQLite for book quantity availability and borrower credit",
        "If okay -> creates loan record and decrements book stock count",
        "Upon return -> calculates elapsed days -> adds fine if overdue",
        "Updates tables and exports transaction summary to ledger log"
      ],
      techFlow: [
        "CLI Controller: Reads user inputs -> parses integers and dates.",
        "Business Engine: Core classes verify loans, calculate fine algorithms.",
        "Persistence: SQLite driver updates book inventories and registers loan tables."
      ],
      future: [
        "Barcode/QR Code scanner hardware integration",
        "Spring Boot Web API backend with email reminder integrations",
        "Digital eBook reading portal module"
      ],
      outcome: "Reduced book processing check-out times to under 10 seconds, and provided automated fine collection reporting features."
    }
  ];

  const currentProject = projectDetails[projectIdx];

  return (
    <div className="modal-backdrop">
      <div className="modal-content glass-card">
        {/* Modal Close */}
        <button onClick={onClose} className="modal-close-btn">
          <X size={24} />
        </button>

        {/* Modal Body */}
        <div className="modal-body-scroll">
          
          {/* Header Image & Title */}
          <div className="modal-image-banner">
            <img src={currentProject.img} alt={currentProject.title} />
            <div className="banner-gradient-overlay"></div>
            <div className="banner-text">
              <span className="modal-category">{currentProject.category}</span>
              <h2 className="modal-title">{currentProject.title}</h2>
            </div>
          </div>

          <div className="modal-grid-details">
            {/* Left Side: Text Details */}
            <div className="modal-main-details">
              
              {/* Section 1: Overview */}
              <div className="detail-section">
                <h3>Overview</h3>
                <p>{currentProject.overview}</p>
              </div>

              {/* Section 2: Problem Statement */}
              <div className="detail-section problem-box">
                <h3>Problem Statement</h3>
                <p>{currentProject.problem}</p>
              </div>

              {/* Section 3: Solution */}
              <div className="detail-section solution-box">
                <h3>Solution</h3>
                <p>{currentProject.solution}</p>
              </div>

              {/* Section 4: Key Features */}
              <div className="detail-section">
                <h3>Key Features</h3>
                <div className="modal-features-list">
                  {currentProject.features.map((feature, fIdx) => (
                    <div key={fIdx} className="modal-feature-item">
                      <CheckCircle2 size={16} className="feature-check-icon" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 5: Future Improvements */}
              <div className="detail-section">
                <h3>Future Improvements</h3>
                <ul className="modal-future-list">
                  {currentProject.future.map((fut, fIdx) => (
                    <li key={fIdx}>{fut}</li>
                  ))}
                </ul>
              </div>

              {/* Section 6: Outcome */}
              <div className="detail-section outcome-box">
                <h3>Outcome & Impact</h3>
                <p>{currentProject.outcome}</p>
              </div>
            </div>

            {/* Right Side: Architecture & Flows */}
            <div className="modal-sidebar-details">
              
              {/* Technology Stack Layer Breakdown */}
              <div className="sidebar-section">
                <h3 className="sidebar-section-title"><Cpu size={18} /> Technology Stack</h3>
                <div className="tech-layers-list">
                  <div className="tech-layer-item">
                    <span className="layer-name">Frontend Layer</span>
                    <p className="layer-desc">{currentProject.techStackDetails.frontend}</p>
                  </div>
                  <div className="tech-layer-item">
                    <span className="layer-name">Backend Layer</span>
                    <p className="layer-desc">{currentProject.techStackDetails.backend}</p>
                  </div>
                  <div className="tech-layer-item">
                    <span className="layer-name">API Layer</span>
                    <p className="layer-desc">{currentProject.techStackDetails.api}</p>
                  </div>
                  <div className="tech-layer-item">
                    <span className="layer-name">Database Layer</span>
                    <p className="layer-desc">{currentProject.techStackDetails.database}</p>
                  </div>
                </div>
              </div>

              {/* Architecture Diagram (Stylized SVG block) */}
              <div className="sidebar-section">
                <h3 className="sidebar-section-title"><Layout size={18} /> Architecture Diagram</h3>
                <div className="architecture-svg-box">
                  <div className="arch-node font-node">Frontend UI (React/Client)</div>
                  <div className="arch-arrow">⬇ REST API JSON Requests</div>
                  <div className="arch-node back-node">Backend Layer (Java/Express)</div>
                  <div className="arch-arrow">⬇ JDBC / SQL Queries</div>
                  <div className="arch-node db-node">Database Engine (MySQL/SQLite)</div>
                </div>
              </div>

              {/* Data Flow */}
              <div className="sidebar-section">
                <h3 className="sidebar-section-title"><ArrowRightLeft size={18} /> Data Flow</h3>
                <div className="flow-steps">
                  {currentProject.dataFlow.map((step, sIdx) => (
                    <div key={sIdx} className="flow-step-item">
                      <span className="step-num">{sIdx + 1}</span>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Flow */}
              <div className="sidebar-section">
                <h3 className="sidebar-section-title"><FileCode size={18} /> Technology Flow</h3>
                <div className="flow-steps">
                  {currentProject.techFlow.map((step, sIdx) => (
                    <div key={sIdx} className="flow-step-item">
                      <ChevronRight size={16} className="step-arrow-icon" />
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <style>{`
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(2, 4, 10, 0.85);
          backdrop-filter: blur(8px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          box-sizing: border-box;
        }

        @media (max-width: 576px) {
          .modal-backdrop {
            padding: 0.5rem;
          }
        }

        .modal-content {
          width: 100%;
          max-width: 1100px;
          height: 90vh;
          padding: 0;
          border-color: rgba(124, 58, 237, 0.3);
          background-color: var(--bg-color);
          position: relative;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6);
          overflow: hidden;
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .modal-close-btn {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          background: rgba(5, 8, 22, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          z-index: 100;
        }

        .modal-close-btn:hover {
          background: var(--primary);
          border-color: transparent;
          transform: rotate(90deg);
        }

        .modal-body-scroll {
          height: 100%;
          overflow-y: auto;
          padding-bottom: 3rem;
        }

        .modal-image-banner {
          position: relative;
          width: 100%;
          height: 320px;
          overflow: hidden;
        }

        .modal-image-banner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .banner-gradient-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(5, 8, 22, 0.2) 0%, rgba(5, 8, 22, 0.95) 100%);
        }

        .banner-text {
          position: absolute;
          bottom: 1.5rem;
          left: 2rem;
          right: 2rem;
          text-align: left;
        }

        .modal-category {
          color: var(--secondary);
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
          display: block;
        }

        .modal-title {
          font-family: var(--font-title);
          font-size: 2.25rem;
          font-weight: 850;
          color: #ffffff;
          line-height: 1.2;
          letter-spacing: -0.02em;
        }

        @media (max-width: 768px) {
          .modal-image-banner {
            height: 220px;
          }
          .modal-title {
            font-size: 1.5rem;
          }
          .banner-text {
            left: 1rem;
            right: 1rem;
            bottom: 1rem;
          }
        }

        .modal-grid-details {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 2.5rem;
          padding: 2rem;
        }

        @media (max-width: 992px) {
          .modal-grid-details {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 1.5rem;
          }
        }

        .modal-main-details {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          text-align: left;
        }

        .detail-section h3 {
          font-family: var(--font-title);
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.75rem;
          border-left: 3px solid var(--primary);
          padding-left: 0.75rem;
        }

        .detail-section p {
          font-size: 0.975rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .problem-box {
          background: rgba(239, 68, 68, 0.03);
          border: 1px solid rgba(239, 68, 68, 0.1);
          padding: 1.25rem;
          border-radius: 8px;
        }

        .problem-box h3 {
          border-left-color: #ef4444;
        }

        .solution-box {
          background: rgba(16, 185, 129, 0.03);
          border: 1px solid rgba(16, 185, 129, 0.1);
          padding: 1.25rem;
          border-radius: 8px;
        }

        .solution-box h3 {
          border-left-color: #10b981;
        }

        .outcome-box {
          background: rgba(59, 130, 246, 0.04);
          border: 1px solid rgba(59, 130, 246, 0.15);
          padding: 1.25rem;
          border-radius: 8px;
        }

        .outcome-box h3 {
          border-left-color: var(--accent);
        }

        .modal-features-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .modal-feature-item {
          display: flex;
          align-items: start;
          gap: 0.75rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .feature-check-icon {
          color: #10b981;
          flex-shrink: 0;
          margin-top: 0.15rem;
        }

        .modal-future-list {
          padding-left: 1.25rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .modal-future-list li {
          margin-bottom: 0.5rem;
        }

        .modal-sidebar-details {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          text-align: left;
        }

        .sidebar-section {
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .sidebar-section-title {
          font-family: var(--font-title);
          font-size: 1.15rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 0.75rem;
        }

        .tech-layers-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .tech-layer-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .layer-name {
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--secondary);
          text-transform: uppercase;
        }

        .layer-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .architecture-svg-box {
          background: var(--bg-darker);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }

        .arch-node {
          width: 100%;
          text-align: center;
          padding: 0.6rem;
          border-radius: 6px;
          font-size: 0.85rem;
          font-weight: 700;
        }

        .font-node {
          background: rgba(124, 58, 237, 0.1);
          border: 1px solid rgba(124, 58, 237, 0.3);
          color: #c084fc;
        }

        .back-node {
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.3);
          color: #60a5fa;
        }

        .db-node {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #34d399;
        }

        .arch-arrow {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .flow-steps {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .flow-step-item {
          display: flex;
          gap: 0.75rem;
          align-items: start;
        }

        .step-num {
          background: var(--primary);
          color: white;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          flex-shrink: 0;
          margin-top: 0.15rem;
        }

        .step-arrow-icon {
          color: var(--accent);
          flex-shrink: 0;
          margin-top: 0.15rem;
        }

        .flow-step-item p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
};

export default ProjectModal;
