import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Download, 
  ExternalLink, 
  ArrowRight, 
  Sparkles, 
  Cpu, 
  Database, 
  Code2, 
  CheckCircle2, 
  Layers, 
  Workflow, 
  Briefcase, 
  GraduationCap, 
  FileCode, 
  Terminal,
  Server
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Home.css';

import profileImg from '../assets/final pro -1mb.jpg';
import resumePdf from '../assets/Yukesh_G_Resume.pdf';

gsap.registerPlugin(ScrollTrigger);

const roles = [
  'Generative AI Developer',
  'LLM & RAG Engineer',
  'FastAPI & Python Developer',
  'React Frontend Developer'
];

const Home = () => {
  const heroRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  const handleExploreClick = () => {
    const projectsSection = document.getElementById('featured-projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    AOS.init({ duration: 900, once: true });

    // Rotating role text
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);

    // GSAP Hero Entrance Animations
    const ctx = gsap.context(() => {
      gsap.from('.hero-badge', { y: 20, opacity: 0, duration: 0.7, delay: 0.1 });
      gsap.from('.hero-title', { y: 30, opacity: 0, duration: 0.8, delay: 0.25, ease: 'power3.out' });
      gsap.from('.hero-roles', { opacity: 0, duration: 0.8, delay: 0.45 });
      gsap.from('.hero-description', { y: 20, opacity: 0, duration: 0.8, delay: 0.6 });
      gsap.from('.hero-cta', { y: 20, opacity: 0, duration: 0.8, delay: 0.75 });
      gsap.from('.hero-highlights-strip', { opacity: 0, y: 15, duration: 0.8, delay: 0.9 });
      
      gsap.from('.hero-image-wrapper', {
        scale: 0.7,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'back.out(1.4)'
      });

      // Subtle ambient float for image
      gsap.to('.hero-image-inner', {
        y: -12,
        duration: 2.5,
        yoyo: true,
        repeat: -1,
        ease: 'power1.inOut'
      });
    }, heroRef);

    return () => {
      clearInterval(interval);
      ctx.revert();
    };
  }, []);

  const genAiProjects = [
    {
      id: 'ai-code-intel',
      title: 'AI Code Intelligence Platform',
      tech: ['Python', 'FastAPI', 'React (Vite)', 'ChromaDB', 'Sentence Transformers', 'BM25', 'Cross-Encoder', 'GitHub API', 'Groq API'],
      points: [
        'Built full-stack code intelligence platform indexing Python repositories from GitHub using AST parsing and ChromaDB for natural-language codebase Q&A with file paths & line ranges.',
        'Implemented hybrid retrieval combining semantic search and BM25 with Reciprocal Rank Fusion (RRF) and Cross-Encoder re-ranking to surface high-relevance code chunks.',
        'Developed an AI pull request reviewer fetching PR diffs via GitHub API and producing Groq-powered review findings validated against added lines.',
        'Exposed REST endpoints for indexing, search, Q&A, and PR review; includes 23 passing Pytest tests covering code parsing and diff validation.'
      ],
      github: 'https://github.com/Yukesh1030/ai-code-intelligence',
      live: null,
      badge: 'Featured • AST Parsing & PR Reviewer',
      accentColor: '#00ff88',
      icon: <Terminal size={22} className="project-type-icon" />
    },
    {
      id: 'multi-pdf-rag',
      title: 'Multi-PDF RAG Knowledge Base',
      tech: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'React (Vite)', 'Docker Compose', 'Groq API'],
      points: [
        'Developed a complete PDF ingestion pipeline with text extraction, overlapping chunking, Sentence Transformers embeddings, and filename/page metadata in ChromaDB.',
        'Engineered upload and Q&A REST endpoints with interactive Swagger/OpenAPI documentation and grounded Groq API answers with precise source citations.',
        'Containerized backend services with Docker Compose and persistent volumes; deployed production React frontend on Vercel with responsive UI.'
      ],
      github: 'https://github.com/Yukesh1030/multi-pdf-rag',
      live: 'https://multi-pdf-rag-five.vercel.app/',
      badge: 'Live Demo • Docker Containerized',
      accentColor: '#38bdf8',
      icon: <Layers size={22} className="project-type-icon" />
    },
    {
      id: 'advanced-rag',
      title: 'Advanced RAG Knowledge Assistant',
      tech: ['Python', 'FastAPI', 'React', 'ChromaDB', 'BM25', 'Sentence Transformers', 'Groq API'],
      points: [
        'Constructed full-stack PDF Q&A system featuring strict file type/size validation, robust text extraction, and persistent ChromaDB indexing with page metadata.',
        'Combined dense semantic retrieval and sparse BM25 with Reciprocal Rank Fusion (RRF) to produce hallucination-resistant answers with source attribution.',
        'Implemented comprehensive Pytest test coverage across document indexing, retrieval pipelines, and upload/query REST APIs.'
      ],
      github: 'https://github.com/Yukesh1030/Advanced-RAG-Knowledge-Assistant',
      live: null,
      badge: 'Hybrid Retrieval • Pytest Covered',
      accentColor: '#a855f7',
      icon: <Workflow size={22} className="project-type-icon" />
    }
  ];

  const skillGroups = [
    {
      title: 'Generative AI & LLMs',
      icon: <Sparkles size={20} className="text-accent" />,
      skills: ['OpenAI API', 'Groq API', 'LLM Integration', 'Prompt Engineering', 'RAG Pipelines', 'Vector Embeddings', 'Tool/Function Calling', 'Grounded Responses', 'Source Attribution', 'AI Code & PR Review']
    },
    {
      title: 'Retrieval & Vector Data',
      icon: <Database size={20} className="text-accent" />,
      skills: ['ChromaDB', 'Sentence Transformers', 'Semantic Search', 'BM25 Keyword Search', 'Hybrid Retrieval', 'Reciprocal Rank Fusion (RRF)', 'Cross-Encoder Re-ranking', 'PDF Ingestion & Chunking', 'Python AST Parsing']
    },
    {
      title: 'Application Development',
      icon: <Code2 size={20} className="text-accent" />,
      skills: ['FastAPI', 'REST APIs', 'GitHub API Integration', 'JSON / Pydantic', 'LangChain', 'LangGraph', 'ReactJS', 'Vite', 'State Management']
    },
    {
      title: 'Engineering & DevOps',
      icon: <Server size={20} className="text-accent" />,
      skills: ['Docker & Docker Compose', 'Pytest Testing', 'API Debugging', 'Environment Secrets', 'Swagger / OpenAPI', 'Git & GitHub', 'Technical Documentation']
    },
    {
      title: 'Programming Languages',
      icon: <FileCode size={20} className="text-accent" />,
      skills: ['Python', 'JavaScript (ES6+)', 'Java', 'SQL', 'C++']
    },
    {
      title: 'Databases & Machine Learning',
      icon: <Cpu size={20} className="text-accent" />,
      skills: ['PostgreSQL', 'MySQL', 'Natural Language Processing (NLP)', 'Machine Learning', 'Deep Learning', 'PyTorch']
    }
  ];

  const experienceList = [
    {
      company: 'Stackly',
      role: 'React Frontend Developer',
      period: 'Dec 2025 – Present',
      badge: 'Current Role',
      bullets: [
        'Develop responsive ReactJS interfaces and integrate complex application features with REST APIs and structured JSON data.',
        'Debug UI/API integration issues, manage code changes through Git/GitHub workflows, and deploy applications seamlessly to Vercel.'
      ]
    },
    {
      company: 'Seval Software Solutions',
      role: 'Associate Software Engineer Intern',
      period: 'Feb 2024 – Mar 2024',
      badge: 'Internship',
      bullets: [
        'Developed ReactJS frontend modules and Java Socket client-server communication functionality; tested and debugged application behavior.',
        'Supported implementation and troubleshooting of robust communication flows designed for concurrent client connections.'
      ]
    }
  ];

  const ragSteps = [
    { num: '01', title: 'Repository & PDF Ingestion', desc: 'Python AST code parsing & PDF chunking with overlapping metadata.' },
    { num: '02', title: 'Dense & Sparse Embeddings', desc: 'Sentence Transformers vector representations stored in persistent ChromaDB.' },
    { num: '03', title: 'Hybrid Retrieval Engine', desc: 'Combines vector semantic search with sparse BM25 keyword matching.' },
    { num: '04', title: 'RRF & Cross-Encoder Re-ranking', desc: 'Reciprocal Rank Fusion reorders most relevant code/document chunks.' },
    { num: '05', title: 'Grounded LLM Generation', desc: 'Groq & OpenAI models synthesize answers anchored by source citations.' },
    { num: '06', title: 'Validated Production API', desc: 'FastAPI REST endpoints containerized with Docker & verified with Pytest.' }
  ];

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="home-hero" ref={heroRef}>
        <div className="bg-grid"></div>
        <div className="glow-circle" style={{ top: '15%', right: '5%' }}></div>
        <div className="glow-circle glow-blue" style={{ bottom: '10%', left: '5%' }}></div>
        
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} className="text-accent animate-pulse" />
              <span>Generative AI & Software Developer</span>
            </div>
            
            <h1 className="hero-title">
              Hi, I'm <span className="text-gradient">Yukesh G</span>
            </h1>

            <div className="hero-roles">
              <span className="role-prefix">Specializing in</span>
              <span className="role-text-animated" key={roleIndex}>
                {roles[roleIndex]}
              </span>
            </div>

            <p className="hero-description">
              Computer Science graduate and software developer with hands-on experience building Python-based Generative AI applications, LLM integrations, and Groq-powered RAG systems. Experienced with ChromaDB, hybrid retrieval (Semantic + BM25), prompt grounding, FastAPI, and responsive React web platforms.
            </p>
            
            <div className="hero-cta">
              <button className="btn btn-primary explore-btn" onClick={handleExploreClick}>
                View GenAI Projects <ArrowRight size={17} className="explore-icon" />
              </button>
              <a href={resumePdf} download="Yukesh_G_Resume.pdf" className="btn btn-outline">
                <Download size={17} /> Download Resume
              </a>
            </div>
            
            <div className="hero-highlights-strip">
              <span className="highlights-label">Core Stack:</span>
              <div className="highlights-tags">
                <span className="mini-tag">Python</span>
                <span className="mini-tag">FastAPI</span>
                <span className="mini-tag">React</span>
                <span className="mini-tag">Groq API</span>
                <span className="mini-tag">ChromaDB</span>
                <span className="mini-tag">RAG</span>
                <span className="mini-tag">Docker</span>
              </div>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/Yukesh1030" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub Profile">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/yukesh-g" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn Profile">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
          
          <div className="hero-image-container">
            <div className="hero-image-wrapper">
              <div className="hero-image-halo"></div>
              <div className="hero-image-inner">
                <img src={profileImg} alt="Yukesh G - Generative AI & Software Developer" className="hero-image" />
              </div>
              <div className="hero-status-pill">
                <span className="status-dot"></span>
                <span>Active React Dev @ Stackly</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Metrics Bar */}
      <section className="metrics-section">
        <div className="container">
          <div className="metrics-grid">
            <div className="metric-card" data-aos="fade-up" data-aos-delay="100">
              <span className="metric-number">3+</span>
              <span className="metric-label">GenAI & RAG Platforms</span>
              <p className="metric-sub">AST Code Q&A, Multi-PDF RAG & Knowledge Assistants</p>
            </div>
            <div className="metric-card" data-aos="fade-up" data-aos-delay="200">
              <span className="metric-number">23+</span>
              <span className="metric-label">Passing Pytest Tests</span>
              <p className="metric-sub">Covering AST parsing, diff checks & PR review validation</p>
            </div>
            <div className="metric-card" data-aos="fade-up" data-aos-delay="300">
              <span className="metric-number">8.01</span>
              <span className="metric-label">CGPA / 10</span>
              <p className="metric-sub">B.E. Computer Science & Engineering (2020–2024)</p>
            </div>
            <div className="metric-card" data-aos="fade-up" data-aos-delay="400">
              <span className="metric-number">Dec 2025</span>
              <span className="metric-label">React Dev @ Stackly</span>
              <p className="metric-sub">Building responsive React UIs & REST API integrations</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured GenAI Projects Section */}
      <section className="section featured-projects-section" id="featured-projects">
        <div className="bg-grid"></div>
        <div className="container">
          <div className="section-header text-center" data-aos="fade-up">
            <div className="badge-tag mb-2">Portfolio Focus</div>
            <h2 className="heading-md">
              Featured <span>GenAI & LLM Projects</span>
            </h2>
            <p className="section-subtext text-muted max-w-2xl mx-auto mt-2">
              Production-ready Generative AI systems built with FastAPI, React, ChromaDB, Sentence Transformers embeddings, and Groq/OpenAI LLM inference.
            </p>
          </div>

          <div className="projects-showcase-grid mt-8">
            {genAiProjects.map((project, idx) => (
              <div 
                className="card project-feature-card" 
                key={project.id} 
                data-aos="fade-up" 
                data-aos-delay={idx * 150}
              >
                <div className="project-feature-header">
                  <div className="project-icon-box" style={{ borderColor: project.accentColor }}>
                    {project.icon}
                  </div>
                  <div className="project-title-area">
                    <span className="project-badge-pill">{project.badge}</span>
                    <h3 className="project-feature-title">{project.title}</h3>
                  </div>
                </div>

                <div className="project-bullets mt-4">
                  <ul>
                    {project.points.map((point, pIdx) => (
                      <li key={pIdx}>
                        <CheckCircle2 size={16} className="bullet-icon text-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-tech-tags mt-4">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-pill">{t}</span>
                  ))}
                </div>

                <div className="project-actions-bar mt-6">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-outline btn-sm"
                    >
                      <FaGithub size={16} /> Source Code
                    </a>
                  )}
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-primary btn-sm"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8" data-aos="fade-up">
            <Link to="/projects" className="btn btn-outline">
              Explore All Projects & Architecture Details <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. GenAI RAG Architecture Flow */}
      <section className="section rag-flow-section">
        <div className="container">
          <div className="section-header text-center" data-aos="fade-up">
            <div className="badge-tag mb-2">End-to-End Pipeline</div>
            <h2 className="heading-md">How I Build <span>Grounded RAG Systems</span></h2>
            <p className="section-subtext text-muted max-w-2xl mx-auto mt-2">
              From raw code/documents to hallucination-free LLM answers with full source attribution.
            </p>
          </div>

          <div className="rag-steps-grid mt-8">
            {ragSteps.map((step, idx) => (
              <div 
                className="card rag-step-card" 
                key={step.num}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <div className="step-num-badge">{step.num}</div>
                <h4 className="step-title">{step.title}</h4>
                <p className="step-desc text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Technical Skills Grid */}
      <section className="section skills-overview-section" id="skills">
        <div className="bg-grid"></div>
        <div className="container">
          <div className="section-header text-center" data-aos="fade-up">
            <div className="badge-tag mb-2">Technical Repertoire</div>
            <h2 className="heading-md">Skills & <span>Technologies</span></h2>
            <p className="section-subtext text-muted max-w-2xl mx-auto mt-2">
              Specialized tools, frameworks, and engineering practices applied across Generative AI, retrieval pipelines, and responsive web apps.
            </p>
          </div>

          <div className="skills-categories-grid mt-8">
            {skillGroups.map((group, idx) => (
              <div 
                className="card skill-group-card" 
                key={group.title}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 120}
              >
                <div className="skill-group-header">
                  <div className="skill-icon-wrap">{group.icon}</div>
                  <h3 className="skill-group-title">{group.title}</h3>
                </div>
                <div className="skill-tags-wrap mt-4">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-tag-item">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8" data-aos="fade-up">
            <Link to="/skills" className="btn btn-outline">
              View Detailed Skills & Competencies <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Professional Experience & Education */}
      <section className="section experience-section" id="experience">
        <div className="container">
          <div className="section-header text-center" data-aos="fade-up">
            <div className="badge-tag mb-2">Background & Journey</div>
            <h2 className="heading-md">Professional <span>Experience</span></h2>
          </div>

          <div className="experience-list mt-8">
            {experienceList.map((exp, idx) => (
              <div 
                className="card exp-item-card" 
                key={exp.company}
                data-aos="fade-up"
                data-aos-delay={idx * 150}
              >
                <div className="exp-top">
                  <div>
                    <span className="exp-role-badge">{exp.badge}</span>
                    <h3 className="exp-role-title">{exp.role}</h3>
                    <h4 className="exp-company-name">
                      <Briefcase size={16} className="text-accent inline-icon" /> {exp.company}
                    </h4>
                  </div>
                  <span className="exp-period-pill">{exp.period}</span>
                </div>
                <ul className="exp-bullets mt-4">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>
                      <span className="bullet-dot"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education Card */}
          <div className="education-card-wrap mt-8" data-aos="fade-up">
            <div className="card education-card">
              <div className="education-icon-box">
                <GraduationCap size={28} className="text-accent" />
              </div>
              <div className="education-content">
                <span className="education-badge">Academic Qualification</span>
                <h3>B.E. in Computer Science & Engineering</h3>
                <p className="edu-institution">
                  Salem College of Engineering & Technology, Anna University
                </p>
                <div className="edu-meta">
                  <span className="meta-tag">Duration: 2020 – 2024</span>
                  <span className="meta-tag highlight-score">CGPA: 8.01 / 10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA Banner */}
      <section className="section home-cta-section">
        <div className="bg-grid"></div>
        <div className="glow-circle" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}></div>
        <div className="container text-center">
          <div className="cta-content-box" data-aos="zoom-in">
            <h2 className="heading-md">Ready to Build Intelligent <span>AI Solutions</span>?</h2>
            <p className="mt-4 text-muted max-w-xl mx-auto">
              I am actively seeking software engineering and Generative AI roles. Let's discuss how my expertise in RAG pipelines, LLM integration, and React can bring value to your engineering team.
            </p>
            <div className="cta-buttons mt-6">
              <Link to="/contact" className="btn btn-primary">
                Get In Touch <ArrowRight size={16} />
              </Link>
              <a href={resumePdf} download="Yukesh_G_Resume.pdf" className="btn btn-outline">
                <Download size={16} /> Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
