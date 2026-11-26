import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Download, Send } from 'lucide-react';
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
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu whenever route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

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

  // Ensures all nav links start at the top of the component/page immediately
  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <NavLink 
          to="/" 
          className="nav-logo" 
          ref={logoRef} 
          onClick={handleNavClick}
          aria-label="Yukesh G Portfolio"
        >
          <span className="logo-symbol">&lt;</span>
          Yukesh<span className="logo-accent">.AI</span>
          <span className="logo-symbol">/&gt;</span>
        </NavLink>

        {/* Desktop Navigation */}
        <ul className="nav-links desktop-only">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Quick Actions */}
        <div className="nav-actions desktop-only">
          <a 
            href={resumePdf} 
            download="Yukesh_G_Resume.pdf"
            className="btn btn-outline btn-sm nav-resume-btn"
          >
            <Download size={14} /> Resume
          </a>
          <NavLink 
            to="/contact" 
            className="btn btn-primary btn-sm nav-hire-btn"
            onClick={handleNavClick}
          >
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
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Simple, Clean Mobile Dropdown Menu */}
      <div className={`simple-mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="container mobile-menu-inner">
          <ul className="simple-mobile-links">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink 
                  to={item.path} 
                  className={({ isActive }) => `simple-mobile-link ${isActive ? 'active' : ''}`}
                  onClick={handleNavClick}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="simple-mobile-actions">
            <a 
              href={resumePdf} 
              download="Yukesh_G_Resume.pdf"
              className="btn btn-outline btn-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Download size={14} /> Resume
            </a>
            <NavLink 
              to="/contact" 
              className="btn btn-primary btn-sm"
              onClick={handleNavClick}
            >
              <Send size={14} /> Connect
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
