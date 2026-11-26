import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Download, 
  ArrowRight, 
  Sparkles, 
  Briefcase, 
  GraduationCap, 
  CheckCircle2, 
  Cpu, 
  ShieldCheck, 
  Terminal, 
  Layers,
  MapPin,
  Mail,
  Calendar
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './About.css';

import aboutImg from '../assets/9ae79506c718899f9c11e56dfb826a1e.jpg';
import resumePdf from '../assets/Yukesh_G_Resume.pdf';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
    window.scrollTo(0, 0);
  }, []);

  const experiences = [
    {
      company: 'Stackly',
      role: 'React Frontend Developer',
      period: 'Dec 2025 – Present',
      location: 'Remote / On-site',
      type: 'Full-time',
      current: true,
      bullets: [
        'Develop responsive ReactJS interfaces and integrate complex application features with REST APIs and structured JSON data.',
        'Debug UI/API integration issues, manage code changes through Git/GitHub workflows, and deploy applications seamlessly to Vercel.',
        'Optimize client-side rendering and component state for cross-device responsiveness.'
      ]
    },
    {
      company: 'Seval Software Solutions',
      role: 'Associate Software Engineer Intern',
      period: 'Feb 2024 – Mar 2024',
      location: 'Tamil Nadu, India',
      type: 'Internship',
      current: false,
      bullets: [
        'Developed ReactJS frontend modules and Java Socket client-server functionality; tested and debugged application behavior.',
        'Supported implementation and troubleshooting of communication flows designed for concurrent client connections.',
        'Collaborated with senior engineers on socket testing and data consistency.'
      ]
    }
  ];

  const engineeringPillars = [
    {
      icon: <Terminal size={24} className="text-accent" />,
      title: 'Code Intelligence & AST Parsing',
      desc: 'Extracted semantic structure from Python repositories using Abstract Syntax Tree (AST) parsing to power natural language Q&A with exact line ranges and file citations.'
    },
    {
      icon: <Layers size={24} className="text-accent" />,
      title: 'Hybrid Retrieval & Re-ranking',
      desc: 'Engineered search pipelines blending sparse BM25 keyword matching with dense Sentence Transformers vector search, fused via Reciprocal Rank Fusion (RRF) and Cross-Encoders.'
    },
    {
      icon: <ShieldCheck size={24} className="text-accent" />,
      title: 'Prompt Grounding & Verification',
      desc: 'Architected prompt safeguards ensuring LLMs only generate answers grounded in verified source documents, eliminating hallucinations in technical workflows.'
    },
    {
      icon: <Cpu size={24} className="text-accent" />,
      title: 'Containerized Production APIs',
      desc: 'Wrapped GenAI models in high-performance FastAPI backends with Pydantic validation, Docker Compose containerization, and automated Pytest test coverage.'
    }
  ];

  return (
    <div className="about-page page-container">
      {/* 1. Header Hero */}
      <section className="section about-hero">
        <div className="bg-grid"></div>
        <div className="glow-circle" style={{ top: '20%', right: '10%' }}></div>
        <div className="glow-circle glow-blue" style={{ bottom: '10%', left: '10%' }}></div>
        
        <div className="container text-center">
          <div className="badge-tag mb-2" data-aos="fade-down">
            <Sparkles size={13} className="inline-icon" /> Background & Engineering Focus
          </div>
          <h1 className="heading-lg" data-aos="fade-up">
            About <span>Yukesh G</span>
          </h1>
          <p className="about-tagline text-muted max-w-2xl mx-auto mt-4" data-aos="fade-up" data-aos-delay="150">
            Computer Science graduate and software developer building Python-based Generative AI applications, LLM integrations, and modern React web applications.
          </p>
        </div>
      </section>

      {/* 2. Professional Story & Summary */}
      <section className="section about-summary-section">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-image-card card" data-aos="fade-right">
              <div className="about-img-frame">
                <img src={aboutImg} alt="Yukesh G Workspace" className="about-img" />
              </div>
              <div className="about-quick-specs mt-4">
                <div className="spec-item">
                  <MapPin size={16} className="text-accent" />
                  <span>Salem, Tamil Nadu, India</span>
                </div>
                <div className="spec-item">
                  <Mail size={16} className="text-accent" />
                  <span>yukeshyuki18@gmail.com</span>
                </div>
                <div className="spec-item">
                  <GraduationCap size={16} className="text-accent" />
                  <span>B.E. Computer Science (8.01 CGPA)</span>
                </div>
              </div>
            </div>

            <div className="about-text-content" data-aos="fade-left">
              <span className="section-label">Professional Summary</span>
              <h2 className="heading-md mt-2">
                Engineering at the Intersection of <span>GenAI & Web</span>
              </h2>
              
              <p className="mt-4 text-body">
                I am a Computer Science graduate and software developer with hands-on experience building Python-based Generative AI applications, LLM integrations, and REST services. Practical exposure to OpenAI API integration and request/response handling, alongside Groq-powered RAG applications.
              </p>
              
              <p className="mt-3 text-body">
                I have built knowledge assistants, a codebase Q&A platform, and an AI pull request reviewer using embeddings, ChromaDB, hybrid retrieval (Semantic + BM25), prompt grounding, and source attribution.
              </p>

              <p className="mt-3 text-body">
                Experienced with FastAPI, React, GitHub API integration, secure environment-based credential handling, automated testing with Pytest, Docker containerization, and technical documentation. Currently working as a <strong>React Frontend Developer at Stackly</strong>, building responsive interfaces and integrating REST APIs.
              </p>

              <div className="about-cta-row mt-6">
                <a href={resumePdf} download="Yukesh_G_Resume.pdf" className="btn btn-primary">
                  <Download size={16} /> Download Full Resume
                </a>
                <a href="https://github.com/Yukesh1030" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <FaGithub size={16} /> GitHub Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Engineering Pillars */}
      <section className="section pillars-section">
        <div className="container">
          <div className="section-header text-center" data-aos="fade-up">
            <span className="badge-tag mb-2">Core Engineering Competencies</span>
            <h2 className="heading-md">How I Solve <span>Technical Problems</span></h2>
          </div>

          <div className="pillars-grid mt-8">
            {engineeringPillars.map((pillar, idx) => (
              <div 
                className="card pillar-card" 
                key={pillar.title}
                data-aos="fade-up"
                data-aos-delay={idx * 120}
              >
                <div className="pillar-icon-box">{pillar.icon}</div>
                <h3 className="pillar-title mt-4">{pillar.title}</h3>
                <p className="pillar-desc mt-2 text-muted">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Professional Experience Timeline */}
      <section className="section experience-timeline-section">
        <div className="bg-grid"></div>
        <div className="container">
          <div className="section-header text-center" data-aos="fade-up">
            <span className="badge-tag mb-2">Career Milestones</span>
            <h2 className="heading-md">Professional <span>Experience</span></h2>
          </div>

          <div className="timeline-cards-list mt-8">
            {experiences.map((exp, idx) => (
              <div 
                className="card timeline-card" 
                key={exp.company}
                data-aos="fade-up"
                data-aos-delay={idx * 150}
              >
                <div className="timeline-card-header">
                  <div>
                    <div className="timeline-badge-group">
                      <span className="status-badge-small">
                        {exp.current ? 'Active Role' : 'Completed'}
                      </span>
                      <span className="type-badge-small">{exp.type}</span>
                    </div>
                    <h3 className="timeline-role-title">{exp.role}</h3>
                    <h4 className="timeline-company-title">
                      <Briefcase size={15} className="text-accent inline-icon" /> {exp.company}
                    </h4>
                  </div>
                  <div className="timeline-date-box">
                    <Calendar size={14} className="text-accent" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="timeline-bullets mt-4">
                  <ul>
                    {exp.bullets.map((b, bIdx) => (
                      <li key={bIdx}>
                        <CheckCircle2 size={16} className="bullet-check text-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Education Section */}
      <section className="section education-section">
        <div className="container">
          <div className="section-header text-center" data-aos="fade-up">
            <span className="badge-tag mb-2">Academic Foundation</span>
            <h2 className="heading-md">Education</h2>
          </div>

          <div className="education-box card max-w-3xl mx-auto mt-8" data-aos="zoom-in">
            <div className="edu-box-header">
              <div className="edu-icon-circle">
                <GraduationCap size={32} className="text-accent" />
              </div>
              <div>
                <span className="edu-sub-badge">Bachelor of Engineering</span>
                <h3 className="edu-degree">Computer Science & Engineering</h3>
                <p className="edu-college">
                  Salem College of Engineering & Technology, Anna University
                </p>
              </div>
            </div>

            <div className="edu-details-grid mt-6">
              <div className="edu-detail-item">
                <span className="edu-detail-label">Graduation Year</span>
                <span className="edu-detail-value">2020 – 2024</span>
              </div>
              <div className="edu-detail-item">
                <span className="edu-detail-label">Cumulative GPA</span>
                <span className="edu-detail-value highlight-score">8.01 / 10</span>
              </div>
              <div className="edu-detail-item">
                <span className="edu-detail-label">Affiliated University</span>
                <span className="edu-detail-value">Anna University</span>
              </div>
              <div className="edu-detail-item">
                <span className="edu-detail-label">Location</span>
                <span className="edu-detail-value">Salem, Tamil Nadu</span>
              </div>
            </div>

            <div className="edu-coursework mt-6">
              <span className="coursework-title">Relevant Technical Foundation:</span>
              <div className="coursework-tags mt-2">
                <span className="tech-pill">Data Structures & Algorithms</span>
                <span className="tech-pill">Object-Oriented Programming (Java/Python)</span>
                <span className="tech-pill">Database Management (SQL/RDBMS)</span>
                <span className="tech-pill">Computer Networks & Socket Programming</span>
                <span className="tech-pill">Software Engineering & SDLC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Contact Banner */}
      <section className="section about-cta-banner">
        <div className="container text-center" data-aos="zoom-in">
          <h2 className="heading-md">Let's Discuss Opportunities</h2>
          <p className="mt-4 text-muted max-w-xl mx-auto">
            Whether you are looking for an engineer to architect RAG pipelines or develop responsive React applications, I'd love to connect.
          </p>
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <Link to="/contact" className="btn btn-primary">
              Send a Message <ArrowRight size={16} />
            </Link>
            <Link to="/projects" className="btn btn-outline">
              Explore Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
