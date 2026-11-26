import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, ArrowUp, Sparkles, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';
import resumePdf from '../assets/Yukesh_G_Resume.pdf';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.footer-col'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" ref={footerRef}>
      <div className="container">
        <div className="footer-grid">
          
          {/* Column 1: Identity & Summary */}
          <div className="footer-col footer-col-wide">
            <div className="footer-brand">
              <span className="footer-logo">
                <span className="logo-symbol">&lt;</span>Yukesh<span className="text-accent">.AI</span><span className="logo-symbol">/&gt;</span>
              </span>
              <span className="footer-pill">
                <Sparkles size={12} /> GenAI & Full-Stack Developer
              </span>
            </div>
            <p className="footer-desc">
              Computer Science graduate specializing in Python-based Generative AI applications, Groq/OpenAI LLM integrations, hybrid RAG with ChromaDB, and modern React platforms.
            </p>
            <div className="social-links">
              <a href="https://github.com/Yukesh1030" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub Profile">
                <FaGithub size={18} />
              </a>
              <a href="https://www.linkedin.com/in/yukesh-g" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn Profile">
                <FaLinkedin size={18} />
              </a>
              <a href="mailto:yukeshyuki18@gmail.com" className="social-icon" aria-label="Send Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="footer-col">
            <h4>Navigation</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/about">About & Experience</Link>
              <Link to="/skills">Technical Skills</Link>
              <Link to="/projects">GenAI Projects</Link>
              <Link to="/contact">Get In Touch</Link>
            </div>
          </div>

          {/* Column 3: Featured GenAI Work */}
          <div className="footer-col">
            <h4>Key Projects</h4>
            <div className="footer-links">
              <a href="https://github.com/Yukesh1030/ai-code-intelligence" target="_blank" rel="noopener noreferrer">
                AI Code Intelligence
              </a>
              <a href="https://multi-pdf-rag-five.vercel.app/" target="_blank" rel="noopener noreferrer">
                Multi-PDF RAG (Live Demo)
              </a>
              <a href="https://github.com/Yukesh1030/Advanced-RAG-Knowledge-Assistant" target="_blank" rel="noopener noreferrer">
                Advanced RAG Assistant
              </a>
              <a href={resumePdf} download="Yukesh_G_Resume.pdf">
                Download Resume (PDF)
              </a>
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div className="footer-col">
            <h4>Contact Info</h4>
            <div className="footer-contact-list">
              <a href="mailto:yukeshyuki18@gmail.com" className="contact-item">
                <Mail size={16} className="text-accent" />
                <span>yukeshyuki18@gmail.com</span>
              </a>
              <div className="contact-item">
                <MapPin size={16} className="text-accent" />
                <span>Salem, Tamil Nadu, India</span>
              </div>
              <div className="availability-tag">
                <span className="status-dot"></span> Open to Full-Time & Freelance Roles
              </div>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Yukesh G. Crafted for AI & Web Engineering.</p>
          <button className="back-to-top" onClick={scrollToTop} aria-label="Scroll back to top">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
