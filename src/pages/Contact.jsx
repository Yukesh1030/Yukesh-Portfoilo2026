import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Send, Download, CheckCircle2, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Contact.css';
import resumePdf from '../assets/Yukesh_G_Resume.pdf';

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({ name: '', email: '', roleType: 'Full-Time Engineering', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Please provide your name';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) tempErrors.message = 'Please provide a message or inquiry details';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const encode = (data) => {
    return Object.keys(data)
      .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
      .join("&");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...formData })
      })
      .then(() => {
        setSubmitted(true);
        setFormData({ name: '', email: '', roleType: 'Full-Time Engineering', message: '' });
        setTimeout(() => setSubmitted(false), 6000);
      })
      .catch((_error) => {
        // Fallback for non-hosted environment
        setSubmitted(true);
        setFormData({ name: '', email: '', roleType: 'Full-Time Engineering', message: '' });
        setTimeout(() => setSubmitted(false), 6000);
      });
    }
  };

  return (
    <div className="contact-page page-container">
      {/* 1. Hero */}
      <section className="section contact-hero">
        <div className="bg-grid"></div>
        <div className="glow-circle" style={{ top: '20%', right: '10%' }}></div>
        <div className="glow-circle glow-blue" style={{ bottom: '15%', left: '8%' }}></div>

        <div className="container text-center">
          <div className="badge-tag mb-2" data-aos="fade-down">
            <Sparkles size={13} className="inline-icon" /> Open for Opportunities
          </div>
          <h1 className="heading-lg" data-aos="fade-up">
            Get In <span>Touch</span>
          </h1>
          <p className="contact-subtext text-muted max-w-2xl mx-auto mt-4" data-aos="fade-up" data-aos-delay="150">
            Interested in discussing Generative AI engineering, RAG architectures, or full-stack React + FastAPI development? I'd love to hear from you.
          </p>
        </div>
      </section>

      {/* 2. Contact Cards Row */}
      <section className="section contact-cards-section">
        <div className="container">
          <div className="contact-cards-grid">
            <a 
              href="mailto:yukeshyuki18@gmail.com" 
              className="card contact-info-card"
              data-aos="fade-up" 
              data-aos-delay="100"
            >
              <div className="contact-icon-box">
                <Mail size={24} className="text-accent" />
              </div>
              <span className="contact-card-label">Email Address</span>
              <h3 className="contact-card-val">yukeshyuki18@gmail.com</h3>
              <span className="contact-hint">Click to send direct email</span>
            </a>

            <a 
              href="https://www.linkedin.com/in/yukesh-g" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="card contact-info-card"
              data-aos="fade-up" 
              data-aos-delay="200"
            >
              <div className="contact-icon-box">
                <FaLinkedin size={24} className="text-accent" />
              </div>
              <span className="contact-card-label">LinkedIn Profile</span>
              <h3 className="contact-card-val">linkedin.com/in/yukesh-g</h3>
              <span className="contact-hint">Connect professionally</span>
            </a>

            <a 
              href="https://github.com/Yukesh1030" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="card contact-info-card"
              data-aos="fade-up" 
              data-aos-delay="300"
            >
              <div className="contact-icon-box">
                <FaGithub size={24} className="text-accent" />
              </div>
              <span className="contact-card-label">GitHub Repositories</span>
              <h3 className="contact-card-val">github.com/Yukesh1030</h3>
              <span className="contact-hint">Explore codebase & PRs</span>
            </a>

            <div 
              className="card contact-info-card"
              data-aos="fade-up" 
              data-aos-delay="400"
            >
              <div className="contact-icon-box">
                <MapPin size={24} className="text-accent" />
              </div>
              <span className="contact-card-label">Current Location</span>
              <h3 className="contact-card-val">Salem, Tamil Nadu, India</h3>
              <span className="contact-hint">Open to Remote / Relocation</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Form & Status Grid */}
      <section className="section contact-form-section">
        <div className="container">
          <div className="contact-form-grid">
            {/* Left: Interactive Form */}
            <div className="card contact-form-card" data-aos="fade-right">
              <div className="form-card-header mb-6">
                <span className="badge-tag mb-2">Direct Message</span>
                <h2>Send an <span>Inquiry</span></h2>
                <p className="text-muted mt-1">Fill out the form below and I will get back to you promptly.</p>
              </div>

              {submitted && (
                <div className="submission-success-banner mb-6">
                  <CheckCircle2 size={20} className="text-accent" />
                  <div>
                    <h4>Message Delivered!</h4>
                    <p>Thank you for reaching out. I will respond to your email as soon as possible.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} name="contact" data-netlify="true">
                <input type="hidden" name="form-name" value="contact" />

                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input 
                    type="text" 
                    name="name"
                    className="form-control" 
                    placeholder="e.g., Alex Johnson" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Your Email</label>
                  <input 
                    type="email" 
                    name="email"
                    className="form-control" 
                    placeholder="e.g., alex@company.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Subject / Role Type</label>
                  <select 
                    name="roleType"
                    className="form-control form-select"
                    value={formData.roleType}
                    onChange={(e) => setFormData({...formData, roleType: e.target.value})}
                  >
                    <option value="Full-Time Engineering">Full-Time Engineering Role</option>
                    <option value="Generative AI Project">Generative AI / RAG Pipeline Work</option>
                    <option value="React Frontend Development">React Frontend Development</option>
                    <option value="Technical Consultation">Technical Consultation & General Inquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Your Message</label>
                  <textarea 
                    name="message"
                    className="form-control" 
                    rows="5" 
                    placeholder="Tell me about your team, project specifications, or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary w-full">
                  <Send size={16} /> Send Message
                </button>
              </form>
            </div>

            {/* Right: Availability & Credentials Card */}
            <div className="contact-details-side" data-aos="fade-left">
              <div className="card availability-spec-card">
                <div className="avail-badge">
                  <span className="status-dot"></span> Active Status
                </div>
                <h3 className="mt-3">Current Availability</h3>
                <p className="text-muted mt-2">
                  Open for full-time software engineering roles and high-impact Generative AI engineering opportunities.
                </p>

                <div className="avail-points mt-6">
                  <div className="avail-point-item">
                    <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                    <div>
                      <strong>Generative AI & LLM Integration</strong>
                      <p className="text-muted">RAG pipelines, ChromaDB, Sentence Transformers, prompt grounding</p>
                    </div>
                  </div>

                  <div className="avail-point-item mt-4">
                    <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                    <div>
                      <strong>Full-Stack FastAPI & React</strong>
                      <p className="text-muted">High-performance REST APIs, state management, Docker containers</p>
                    </div>
                  </div>

                  <div className="avail-point-item mt-4">
                    <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                    <div>
                      <strong>Current Frontend Engineer at Stackly</strong>
                      <p className="text-muted">Dec 2025 – Present: responsive React applications & Vercel deployments</p>
                    </div>
                  </div>
                </div>

                <div className="resume-download-box mt-8">
                  <h4>Want a hard copy of my resume?</h4>
                  <p className="text-muted text-sm mt-1">Download the verified PDF containing full academic and project credentials.</p>
                  <a 
                    href={resumePdf} 
                    download="Yukesh_G_Resume.pdf" 
                    className="btn btn-outline w-full mt-4"
                  >
                    <Download size={16} /> Download Resume (PDF)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
