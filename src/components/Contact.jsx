import React, { useState } from 'react';
import { Mail, Send, AlertCircle, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      // Reset success status after 5s
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="bg-blob blob-purple" style={{ bottom: '5%', left: '5%' }}></div>
      <div className="container">
        <div className="section-header">
          <h2>Let's Build Something Impactful</h2>
          <p>Have an opportunity, internship role, or project collaboration in mind? Reach out today.</p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct channels */}
          <div className="contact-info-panel">
            <div className="glass-card contact-info-card">
              <h3 className="card-title-accent">Direct Connection</h3>
              <p className="contact-text">
                Feel free to email me directly or connect through professional networks. I monitor these channels daily and look forward to responding to opportunities.
              </p>

              <div className="contact-methods">
                <a href="mailto:patolepooja2403@gmail.com" className="contact-method-item">
                  <div className="method-icon-box bg-mail">
                    <Mail size={20} />
                  </div>
                  <div className="method-details">
                    <span>Email Address</span>
                    <strong>patolepooja2403@gmail.com</strong>
                  </div>
                </a>

                <a 
                  href="https://www.linkedin.com/in/pooja-patole-92722137b/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="contact-method-item"
                >
                  <div className="method-icon-box bg-link">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </div>
                  <div className="method-details">
                    <span>LinkedIn Profile</span>
                    <strong>pooja-patole-92722137b</strong>
                  </div>
                </a>
              </div>

              <div className="quick-response-box">
                <span className="response-bullet">⚡</span>
                <p><strong>Response Time:</strong> Typically replies within 24 hours.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-panel">
            <div className="glass-card contact-form-card">
              <form onSubmit={handleSubmit} className="contact-form">
                
                {/* Name */}
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="Your Full Name"
                  />
                  {errors.name && (
                    <span className="error-message-text">
                      <AlertCircle size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <span className="error-message-text">
                      <AlertCircle size={12} /> {errors.email}
                    </span>
                  )}
                </div>

                {/* Subject */}
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`form-input ${errors.subject ? 'input-error' : ''}`}
                    placeholder="Topic / Role Title"
                  />
                  {errors.subject && (
                    <span className="error-message-text">
                      <AlertCircle size={12} /> {errors.subject}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-input ${errors.message ? 'input-error' : ''}`}
                    placeholder="Type your message details here..."
                  ></textarea>
                  {errors.message && (
                    <span className="error-message-text">
                      <AlertCircle size={12} /> {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit Status Notifications */}
                {submitSuccess && (
                  <div className="status-notification success-notif">
                    <CheckCircle2 size={16} />
                    <span>Thank you! Your message was sent successfully.</span>
                  </div>
                )}

                {/* Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-submit"
                >
                  <Send size={16} />
                  <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>

              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          position: relative;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 2.5rem;
          align-items: start;
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .contact-info-card, .contact-form-card {
          padding: 2.5rem;
        }

        @media (max-width: 576px) {
          .contact-info-card, .contact-form-card {
            padding: 1.5rem;
          }
        }

        .contact-text {
          font-size: 0.975rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 2rem;
          text-align: left;
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-bottom: 2rem;
        }

        .contact-method-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 1rem;
          border-radius: 10px;
          text-decoration: none;
          color: var(--text-primary);
          transition: all 0.3s ease;
          text-align: left;
        }

        .contact-method-item:hover {
          background: rgba(124, 58, 237, 0.05);
          border-color: rgba(124, 58, 237, 0.25);
          transform: translateY(-2px);
        }

        .method-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .bg-mail {
          background: rgba(124, 58, 237, 0.1);
          color: var(--secondary);
          border: 1px solid rgba(124, 58, 237, 0.2);
        }

        .bg-link {
          background: rgba(59, 130, 246, 0.1);
          color: var(--accent);
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .method-details {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .method-details span {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }

        .method-details strong {
          font-size: 0.95rem;
          word-break: break-all;
        }

        .quick-response-box {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.15);
          padding: 0.85rem 1.25rem;
          border-radius: 8px;
          text-align: left;
        }

        .response-bullet {
          font-size: 1.1rem;
        }

        .quick-response-box p {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .quick-response-box strong {
          color: #ffffff;
        }

        /* Contact Form Styles */
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          text-align: left;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #ffffff;
        }

        .form-input {
          background: rgba(5, 8, 22, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 0.95rem;
          transition: all 0.3s ease;
          width: 100%;
        }

        .form-input:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 10px rgba(124, 58, 237, 0.2);
          background: rgba(5, 8, 22, 0.8);
        }

        .form-input::placeholder {
          color: var(--text-muted);
        }

        .input-error {
          border-color: #ef4444;
        }

        .error-message-text {
          color: #f87171;
          font-size: 0.75rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          margin-top: 0.25rem;
        }

        .status-notification {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .success-notif {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #34d399;
        }

        .btn-submit {
          width: 100%;
          margin-top: 0.5rem;
        }
      `}</style>
    </section>
  );
};

export default Contact;
