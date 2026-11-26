import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, 
  Sparkles, 
  Terminal, 
  Layers, 
  Workflow, 
  CheckCircle2, 
  Cpu, 
  FileCode,
  ArrowRight
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Projects.css';

import resumePdf from '../assets/Yukesh_G_Resume.pdf';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
    window.scrollTo(0, 0);
  }, []);

  const projects = [
    {
      id: 'ai-code-intelligence',
      title: 'AI Code Intelligence Platform',
      category: 'genai',
      badge: 'GenAI Flagship • AST & PR Reviewer',
      accentColor: '#00ff88',
      icon: <Terminal size={24} className="text-accent" />,
      tagline: 'Natural-language codebase Q&A with AST parsing, ChromaDB, and automated AI pull request reviews.',
      tech: ['Python', 'FastAPI', 'React (Vite)', 'ChromaDB', 'Sentence Transformers', 'BM25', 'Cross-Encoder', 'GitHub API', 'Groq API'],
      bullets: [
        'Built a full-stack code intelligence platform (React + FastAPI) that indexes Python repositories from GitHub using AST parsing and ChromaDB, enabling natural-language codebase Q&A with source citations, file paths and line ranges.',
        'Implemented hybrid retrieval combining semantic search and BM25 with Reciprocal Rank Fusion (RRF) and Cross-Encoder re-ranking to surface the most relevant code chunks before LLM generation.',
        'Developed an AI pull request reviewer that retrieves PR diffs through the GitHub API and generates Groq-powered review findings, validating each finding against the PR’s added lines.',
        'Exposed REST endpoints for repository indexing, search, Q&A and PR review, with a React dashboard showing backend status; added prompt-grounding safeguards and environment-based API key management.',
        'Wrote 23 passing Pytest tests covering code parsing, diff parsing and PR review validation.'
      ],
      github: 'https://github.com/Yukesh1030/ai-code-intelligence',
      live: null,
      stats: '23 Pytests Passed • Hybrid RRF'
    },
    {
      id: 'multi-pdf-rag',
      title: 'Multi-PDF RAG Knowledge Base',
      category: 'genai',
      badge: 'Production RAG • Live on Vercel',
      accentColor: '#38bdf8',
      icon: <Layers size={24} style={{ color: '#38bdf8' }} />,
      tagline: 'Multi-document ingestion pipeline with persistent ChromaDB storage and grounded Groq API answers.',
      tech: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'React (Vite)', 'Docker Compose', 'Groq API'],
      bullets: [
        'Developed a PDF ingestion pipeline with text extraction, overlapping chunking, Sentence Transformers embeddings and filename/page metadata in ChromaDB.',
        'Built upload and Q&A REST endpoints with Swagger documentation and grounded Groq API answers with source citations.',
        'Containerized the backend using Docker Compose and persistent volumes; deployed the React (Vite) frontend on Vercel.'
      ],
      github: 'https://github.com/Yukesh1030/multi-pdf-rag',
      live: 'https://multi-pdf-rag-five.vercel.app/',
      stats: 'Docker Containerized • Live Demo Available'
    },
    {
      id: 'advanced-rag-assistant',
      title: 'Advanced RAG Knowledge Assistant',
      category: 'genai',
      badge: 'Hybrid Search • Reciprocal Rank Fusion',
      accentColor: '#a855f7',
      icon: <Workflow size={24} style={{ color: '#a855f7' }} />,
      tagline: 'Full-stack PDF Q&A with dense+sparse hybrid retrieval, RRF ranking, and Pytest test coverage.',
      tech: ['Python', 'FastAPI', 'React', 'ChromaDB', 'BM25', 'Sentence Transformers', 'Groq API'],
      bullets: [
        'Built a full-stack PDF Q&A app with file type/size validation, text extraction, overlapping chunks and persistent ChromaDB indexing with source metadata.',
        'Combined semantic retrieval and BM25 with Reciprocal Rank Fusion to generate grounded LLM answers with source details; exposed upload, ask, list and delete APIs.',
        'Wrote Pytest coverage for API, indexing and retrieval workflows.'
      ],
      github: 'https://github.com/Yukesh1030/Advanced-RAG-Knowledge-Assistant',
      live: null,
      stats: 'BM25 + Semantic Search • Pytest Verified'
    },
    {
      id: 'user-tracker',
      title: 'Fullstack User-Tracker System',
      category: 'web',
      badge: 'Full Stack Web App',
      accentColor: '#00ff88',
      icon: <FileCode size={24} className="text-accent" />,
      tagline: 'User tracking web app with role-based access control, analytics dashboard, and PostgreSQL backend.',
      tech: ['ReactJS', 'Django', 'REST API', 'PostgreSQL', 'Tailwind CSS'],
      bullets: [
        'Engineered responsive React interface for managing multi-tier user activities and authentication.',
        'Created secure REST APIs with token authorization and role-based permissions in Django & PostgreSQL.',
        'Built dashboard visualizations for user engagement and activity tracking.'
      ],
      github: 'https://github.com/Yukesh1030/user-tracker',
      live: null,
      stats: 'Role-Based Access • PostgreSQL'
    },
    {
      id: 'real-time-chat',
      title: 'Real-Time Chat & Socket Platform',
      category: 'web',
      badge: 'Concurrent Networking',
      accentColor: '#38bdf8',
      icon: <Cpu size={24} style={{ color: '#38bdf8' }} />,
      tagline: 'Client-server socket architecture supporting multi-client private rooms and message persistence.',
      tech: ['ReactJS', 'Java Sockets', 'WebSockets', 'Multi-threading', 'CSS3'],
      bullets: [
        'Implemented robust Java Socket multi-threaded client-server architecture supporting 50+ concurrent users.',
        'Integrated dynamic ReactJS frontend with real-time socket events for private and group messaging.',
        'Handled packet loss, connection retries, and thread pooling for reliable message transmission.'
      ],
      github: 'https://github.com/Yukesh1030/chat-application',
      live: null,
      stats: 'Concurrent Sockets • 50+ Users'
    }
  ];

  const filteredProjects = projects.filter(p => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <div className="projects-page page-container">
      {/* 1. Hero */}
      <section className="section projects-hero">
        <div className="bg-grid"></div>
        <div className="glow-circle" style={{ top: '20%', right: '10%' }}></div>
        <div className="glow-circle glow-blue" style={{ bottom: '15%', left: '8%' }}></div>

        <div className="container text-center">
          <div className="badge-tag mb-2" data-aos="fade-down">
            <Sparkles size={13} className="inline-icon" /> Engineering Portfolio
          </div>
          <h1 className="heading-lg" data-aos="fade-up">
            Featured <span>Projects</span>
          </h1>
          <p className="projects-subtext text-muted max-w-2xl mx-auto mt-4" data-aos="fade-up" data-aos-delay="150">
            Showcase of production-oriented Generative AI platforms, hybrid RAG knowledge assistants, and full-stack software applications.
          </p>
        </div>
      </section>

      {/* 2. Filter Navigation */}
      <section className="section projects-filter-section">
        <div className="container">
          <div className="filter-tabs-wrapper" data-aos="fade-up">
            <div className="filter-tabs">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                <span>All Projects ({projects.length})</span>
              </button>
              <button 
                className={`filter-btn ${filter === 'genai' ? 'active' : ''}`}
                onClick={() => setFilter('genai')}
              >
                <Sparkles size={15} />
                <span>GenAI & RAG ({projects.filter(p => p.category === 'genai').length})</span>
              </button>
              <button 
                className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
                onClick={() => setFilter('web')}
              >
                <FileCode size={15} />
                <span>Full-Stack Web ({projects.filter(p => p.category === 'web').length})</span>
              </button>
            </div>
          </div>

          {/* 3. Detailed Projects List */}
          <div className="projects-card-stack mt-8">
            {filteredProjects.map((project, idx) => (
              <div 
                className="card project-detail-card" 
                key={project.id}
                data-aos="fade-up"
                data-aos-delay={idx * 120}
              >
                {/* Header Row */}
                <div className="project-detail-header">
                  <div className="project-header-left">
                    <div className="project-detail-icon" style={{ borderColor: project.accentColor }}>
                      {project.icon}
                    </div>
                    <div>
                      <div className="project-badge-row">
                        <span className="project-status-pill">{project.badge}</span>
                        {project.stats && (
                          <span className="project-stats-pill font-mono">{project.stats}</span>
                        )}
                      </div>
                      <h2 className="project-detail-title">{project.title}</h2>
                    </div>
                  </div>

                  <div className="project-actions-top">
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn btn-outline btn-sm"
                      >
                        <FaGithub size={15} /> GitHub
                      </a>
                    )}
                    {project.live && (
                      <a 
                        href={project.live} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn btn-primary btn-sm"
                      >
                        <ExternalLink size={15} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>

                {/* Tagline */}
                <p className="project-detail-tagline mt-3">{project.tagline}</p>

                {/* Key Achievements & Resume Bullets */}
                <div className="project-detail-bullets mt-4">
                  <h4 className="bullets-heading">Technical Highlights & Implementation:</h4>
                  <ul>
                    {project.bullets.map((b, bIdx) => (
                      <li key={bIdx}>
                        <CheckCircle2 size={16} className="bullet-check text-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="project-tech-row mt-6">
                  <span className="tech-row-label">Technologies:</span>
                  <div className="tech-tags-list">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-pill">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Mobile Bottom Actions (visible on mobile only) */}
                <div className="project-actions-mobile mt-6">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-outline w-full"
                    >
                      <FaGithub size={16} /> View Source Code
                    </a>
                  )}
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-primary w-full"
                    >
                      <ExternalLink size={16} /> Open Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RAG Architecture Deep Dive Section */}
      <section className="section architecture-breakdown-section">
        <div className="bg-grid"></div>
        <div className="container">
          <div className="section-header text-center" data-aos="fade-up">
            <span className="badge-tag mb-2">Technical Implementation</span>
            <h2 className="heading-md">How the <span>AI Code Intelligence</span> Platform Works</h2>
            <p className="section-subtext text-muted max-w-2xl mx-auto mt-2">
              Combining AST parsing, dense vector embeddings, sparse lexical retrieval, and automated PR verification.
            </p>
          </div>

          <div className="arch-cards-grid mt-8">
            <div className="card arch-card" data-aos="fade-up" data-aos-delay="100">
              <span className="arch-num font-mono">01</span>
              <h3>AST Syntax Ingestion</h3>
              <p className="text-muted mt-2">
                Uses Python's built-in `ast` module to walk the abstract syntax tree of repository files, extracting functions, classes, and docstrings alongside their exact start and end line ranges.
              </p>
            </div>

            <div className="card arch-card" data-aos="fade-up" data-aos-delay="200">
              <span className="arch-num font-mono">02</span>
              <h3>Hybrid Retrieval & RRF</h3>
              <p className="text-muted mt-2">
                Queries are run through Sentence Transformers vector search in ChromaDB and BM25 token matching. Results are fused with Reciprocal Rank Fusion (RRF) and scored by a Cross-Encoder.
              </p>
            </div>

            <div className="card arch-card" data-aos="fade-up" data-aos-delay="300">
              <span className="arch-num font-mono">03</span>
              <h3>AI Pull Request Reviewer</h3>
              <p className="text-muted mt-2">
                Pulls PR diffs through GitHub API, parses added lines, prompts Groq LLM with strict grounding instructions, and asserts each review finding against modified code with 23 passing Pytests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Contact CTA */}
      <section className="section projects-cta-section">
        <div className="container text-center" data-aos="zoom-in">
          <h2 className="heading-md">Interested in Collaborating?</h2>
          <p className="mt-4 text-muted max-w-xl mx-auto">
            I am available for software engineering and GenAI roles. Let's build robust intelligent systems together.
          </p>
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <Link to="/contact" className="btn btn-primary">
              Contact Me <ArrowRight size={16} />
            </Link>
            <a href={resumePdf} download="Yukesh_G_Resume.pdf" className="btn btn-outline">
              Download Resume
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
