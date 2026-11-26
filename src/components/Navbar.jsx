import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, Send, Download } from 'lucide-react';
import gsap from 'gsap';
import './Navbar.css';
import resumePdf from '../assets/Yukesh_G_Resume.pdf';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const logoRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu whenever route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    gsap.fromTo(
      logoRef.current,
      { y: -30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <NavLink to="/" className="nav-logo" ref={logoRef} aria-label="Yukesh G Portfolio">
          <span className="logo-symbol">&lt;</span>
          Yukesh<span className="logo-accent">.AI</span>
          <span className="logo-symbol">/&gt;</span>
        </NavLink>

        {/* Desktop Nav */}
        <ul className="nav-links desktop-only">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Actions */}
        <div className="nav-actions desktop-only">
          <a 
            href={resumePdf} 
            download="Yukesh_G_Resume.pdf"
            className="btn btn-outline btn-sm nav-resume-btn"
          >
            <Download size={14} /> Resume
          </a>
          <NavLink to="/contact" className="btn btn-primary btn-sm nav-hire-btn">
            <Send size={14} /> Connect
          </NavLink>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="hamburger" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Backdrop & Drawer */}
        <div 
          className={`mobile-backdrop ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-drawer-header">
            <span className="mobile-drawer-title">Navigation</span>
            <span className="status-badge">
              <span className="status-dot"></span> Available for Work
            </span>
          </div>

          <ul className="mobile-nav-links">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink 
                  to={item.path} 
                  className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>{item.name}</span>
                  <Sparkles size={16} className="mobile-nav-sparkle" />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer-footer">
            <a 
              href={resumePdf} 
              download="Yukesh_G_Resume.pdf"
              className="btn btn-outline w-full"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Download size={16} /> Download Resume
            </a>
            <NavLink 
              to="/contact" 
              className="btn btn-primary w-full"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Send size={16} /> Get In Touch
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
