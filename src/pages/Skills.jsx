import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Search, 
  Code2, 
  Database, 
  Server, 
  Cpu, 
  FileCode, 
  Layers, 
  CheckCircle2, 
  Terminal, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Skills.css';

const categories = [
  { id: 'All', name: 'All Skills', icon: <Sparkles size={16} /> },
  { id: 'GenAI', name: 'Generative AI & LLMs', icon: <Sparkles size={16} /> },
  { id: 'Retrieval', name: 'Retrieval & Vector Data', icon: <Database size={16} /> },
  { id: 'AppDev', name: 'Application Development', icon: <Code2 size={16} /> },
  { id: 'Engineering', name: 'Engineering Practices', icon: <Server size={16} /> },
  { id: 'Programming', name: 'Programming Languages', icon: <FileCode size={16} /> },
  { id: 'DatabasesML', name: 'Databases & ML', icon: <Cpu size={16} /> }
];

const allSkills = [
  // 1. Generative AI & LLMs
  { name: 'OpenAI API', category: 'GenAI', desc: 'API integration, prompt design, and JSON mode completions' },
  { name: 'Groq API', category: 'GenAI', desc: 'Ultra-fast Llama-3 inference for real-time RAG and PR reviews' },
  { name: 'LLM Integration', category: 'GenAI', desc: 'Multi-provider model orchestration and token optimization' },
  { name: 'Prompt Engineering', category: 'GenAI', desc: 'Few-shot prompting, chain-of-thought, system instructions' },
  { name: 'RAG Architecture', category: 'GenAI', desc: 'End-to-end Retrieval-Augmented Generation workflows' },
  { name: 'Vector Embeddings', category: 'GenAI', desc: 'Dense semantic representations via Sentence Transformers' },
  { name: 'Tool & Function Calling', category: 'GenAI', desc: 'Structured LLM outputs driving backend tools & actions' },
  { name: 'Grounded Responses', category: 'GenAI', desc: 'Restricting generation to retrieved contexts without hallucination' },
  { name: 'Source Attribution', category: 'GenAI', desc: 'Attaching file paths, line numbers, and page citations' },
  { name: 'AI Code & PR Review', category: 'GenAI', desc: 'Automated diff analysis validated against git added lines' },

  // 2. Retrieval & Data
  { name: 'ChromaDB', category: 'Retrieval', desc: 'Persistent vector storage with metadata filtering' },
  { name: 'Sentence Transformers', category: 'Retrieval', desc: 'High-quality dense embeddings for code and technical text' },
  { name: 'Semantic Search', category: 'Retrieval', desc: 'Cosine similarity ranking over high-dimensional vector spaces' },
  { name: 'BM25 Keyword Search', category: 'Retrieval', desc: 'Sparse lexical retrieval for exact token and keyword matching' },
  { name: 'Hybrid Retrieval', category: 'Retrieval', desc: 'Blending dense semantic and sparse BM25 scores' },
  { name: 'Reciprocal Rank Fusion (RRF)', category: 'Retrieval', desc: 'Rank aggregation combining disparate search result lists' },
  { name: 'Cross-Encoder Re-ranking', category: 'Retrieval', desc: 'Deep cross-attention scoring for top search candidates' },
  { name: 'PDF Ingestion & Chunking', category: 'Retrieval', desc: 'Text extraction with overlapping chunk windows and page tags' },
  { name: 'Python AST Parsing', category: 'Retrieval', desc: 'Abstract Syntax Tree code structure analysis for functions & classes' },

  // 3. Application Development
  { name: 'FastAPI', category: 'AppDev', desc: 'Async Python REST API framework with high throughput' },
  { name: 'REST APIs', category: 'AppDev', desc: 'Clean endpoint architecture with standardized status codes & JSON' },
  { name: 'GitHub API Integration', category: 'AppDev', desc: 'Pull request diff retrieval, commit inspections, and comments' },
  { name: 'JSON & Pydantic', category: 'AppDev', desc: 'Strict data modeling, schema generation, and payload validation' },
  { name: 'LangChain', category: 'AppDev', desc: 'Document loaders, text splitters, and vector store chains' },
  { name: 'LangGraph', category: 'AppDev', desc: 'Graph-based stateful agent workflows and cyclic multi-step reasoning' },
  { name: 'ReactJS', category: 'AppDev', desc: 'Component architecture, custom hooks, and state management' },
  { name: 'Vite', category: 'AppDev', desc: 'Fast modern build tooling and hot module replacement' },

  // 4. Engineering Practices
  { name: 'Git & GitHub', category: 'Engineering', desc: 'Branching, code reviews, PR workflows, and version control' },
  { name: 'Pytest Testing', category: 'Engineering', desc: '23+ automated test suites covering AST parsing & diff validation' },
  { name: 'API Testing & Debugging', category: 'Engineering', desc: 'Endpoint validation, edge case handling, and error tracing' },
  { name: 'Environment Secret Management', category: 'Engineering', desc: 'Secure credential handling via .env and key isolation' },
  { name: 'Docker & Docker Compose', category: 'Engineering', desc: 'Containerizing multi-service backends with persistent volumes' },
  { name: 'Swagger / OpenAPI', category: 'Engineering', desc: 'Interactive self-documenting REST API interfaces' },
  { name: 'Technical Documentation', category: 'Engineering', desc: 'Architecture specs, API guides, and setup walkthroughs' },

  // 5. Programming Languages
  { name: 'Python', category: 'Programming', desc: 'Primary language for GenAI, FastAPI, AST parsing, and Pytest' },
  { name: 'JavaScript (ES6+)', category: 'Programming', desc: 'Frontend React engineering, asynchronous operations, and DOM' },
  { name: 'Java', category: 'Programming', desc: 'Socket programming, client-server architectures, and OOP' },
  { name: 'SQL', category: 'Programming', desc: 'Relational query design, indexing, and data modeling' },
  { name: 'C++', category: 'Programming', desc: 'Core computer science algorithms and memory management basics' },

  // 6. Databases & ML
  { name: 'PostgreSQL', category: 'DatabasesML', desc: 'Relational data management and structured application state' },
  { name: 'MySQL', category: 'DatabasesML', desc: 'Relational databases, indexing, and normalized schemas' },
  { name: 'Natural Language Processing (NLP)', category: 'DatabasesML', desc: 'Tokenization, lexical analysis, and text normalization' },
  { name: 'Machine Learning', category: 'DatabasesML', desc: 'Supervised/unsupervised algorithms, evaluation metrics' },
  { name: 'Deep Learning', category: 'DatabasesML', desc: 'Neural architectures, embeddings, and representation learning' },
  { name: 'PyTorch', category: 'DatabasesML', desc: 'Tensors, model loading, and computational graphs' }
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
    window.scrollTo(0, 0);
  }, []);

  const filteredSkills = useMemo(() => {
    return allSkills.filter((skill) => {
      const matchesCategory = activeCategory === 'All' || skill.category === activeCategory;
      const matchesQuery = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            skill.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="skills-page page-container">
      {/* 1. Hero */}
      <section className="section skills-hero">
        <div className="bg-grid"></div>
        <div className="glow-circle" style={{ top: '20%', right: '10%' }}></div>
        <div className="glow-circle glow-purple" style={{ bottom: '15%', left: '8%' }}></div>

        <div className="container text-center">
          <div className="badge-tag mb-2" data-aos="fade-down">
            <Sparkles size={13} className="inline-icon" /> Technical Arsenal
          </div>
          <h1 className="heading-lg" data-aos="fade-up">
            Technical <span>Skills</span>
          </h1>
          <p className="skills-subtitle text-muted max-w-2xl mx-auto mt-4" data-aos="fade-up" data-aos-delay="150">
            A comprehensive breakdown of my engineering capabilities spanning Generative AI, hybrid vector retrieval, full-stack React & FastAPI development, and DevOps practices.
          </p>
        </div>
      </section>

      {/* 2. Interactive Search & Category Filter */}
      <section className="section skills-filter-section">
        <div className="container">
          <div className="skills-controls-box" data-aos="fade-up">
            {/* Search Input */}
            <div className="skills-search-wrapper">
              <Search size={18} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search skills (e.g., FastAPI, ChromaDB, Groq, Docker, Pytest, AST)..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="skills-search-input"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="search-clear-btn"
                  aria-label="Clear search"
                >
                  &times;
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="category-pills-row">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`category-pill ${activeCategory === cat.id ? 'active' : ''}`}
                >
                  {cat.icon}
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Results Summary Counter */}
          <div className="skills-results-count text-muted mt-4">
            Showing <strong>{filteredSkills.length}</strong> skills {activeCategory !== 'All' ? `in ${categories.find(c => c.id === activeCategory)?.name}` : ''}
          </div>

          {/* Skills Grid */}
          <div className="skills-showcase-grid mt-6">
            {filteredSkills.map((skill, idx) => (
              <div 
                className="card skill-item-card" 
                key={skill.name}
                data-aos="fade-up"
                data-aos-delay={(idx % 6) * 60}
              >
                <div className="skill-card-top">
                  <div className="skill-header-meta">
                    <span className="skill-category-badge">
                      {categories.find(c => c.id === skill.category)?.name || skill.category}
                    </span>
                    <h3 className="skill-card-name">{skill.name}</h3>
                  </div>
                  <CheckCircle2 size={18} className="text-accent skill-check-icon" />
                </div>
                <p className="skill-card-desc mt-2">{skill.desc}</p>
              </div>
            ))}
          </div>

          {filteredSkills.length === 0 && (
            <div className="no-skills-found text-center card p-8 mt-6">
              <p className="text-muted">No skills found matching "{searchQuery}". Try another keyword or clear the search.</p>
              <button onClick={() => { setSearchQuery(''); setActiveCategory('All'); }} className="btn btn-outline btn-sm mt-4">
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Deep Dive: GenAI & RAG Competencies */}
      <section className="section genai-competencies-section">
        <div className="bg-grid"></div>
        <div className="container">
          <div className="section-header text-center" data-aos="fade-up">
            <span className="badge-tag mb-2">Architectural Strengths</span>
            <h2 className="heading-md">Generative AI <span>Specializations</span></h2>
          </div>

          <div className="grid grid-cols-3 mt-8">
            <div className="card genai-spec-card" data-aos="fade-up" data-aos-delay="100">
              <div className="spec-icon-box">
                <Terminal size={22} className="text-accent" />
              </div>
              <h3 className="mt-4">Codebase Intelligence</h3>
              <p className="mt-2 text-muted">
                Extracting Python syntax structure via AST parsing to enable file-level and function-level question-answering with exact file paths and line ranges.
              </p>
              <div className="spec-tags mt-4">
                <span className="mini-tag">AST Parsing</span>
                <span className="mini-tag">GitHub API</span>
                <span className="mini-tag">PR Review</span>
              </div>
            </div>

            <div className="card genai-spec-card" data-aos="fade-up" data-aos-delay="200">
              <div className="spec-icon-box">
                <Layers size={22} className="text-accent" />
              </div>
              <h3 className="mt-4">Hybrid Vector & Lexical RAG</h3>
              <p className="mt-2 text-muted">
                Combining semantic dense retrieval with BM25 keyword matching via Reciprocal Rank Fusion (RRF) and Cross-Encoder re-ranking for ultra-precise context assembly.
              </p>
              <div className="spec-tags mt-4">
                <span className="mini-tag">ChromaDB</span>
                <span className="mini-tag">BM25</span>
                <span className="mini-tag">Cross-Encoder</span>
              </div>
            </div>

            <div className="card genai-spec-card" data-aos="fade-up" data-aos-delay="300">
              <div className="spec-icon-box">
                <ShieldCheck size={22} className="text-accent" />
              </div>
              <h3 className="mt-4">Grounded Responses</h3>
              <p className="mt-2 text-muted">
                Safeguarding LLM generation with strict system prompts, source citation requirements, and 23 automated Pytests to prevent hallucinations.
              </p>
              <div className="spec-tags mt-4">
                <span className="mini-tag">Groq API</span>
                <span className="mini-tag">OpenAI API</span>
                <span className="mini-tag">Pytest (23 Tests)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="section skills-cta-section">
        <div className="container text-center" data-aos="zoom-in">
          <h2 className="heading-md">Want to see these skills in action?</h2>
          <p className="mt-4 text-muted max-w-xl mx-auto">
            Check out the live code repositories and full-stack demos built with these technologies.
          </p>
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <Link to="/projects" className="btn btn-primary">
              View GenAI Projects <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;
