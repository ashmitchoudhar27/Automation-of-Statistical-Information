import React, { useState, useEffect, useContext } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiActivity, FiMenu, FiX, FiLogOut, FiLayout } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const navLinks = [
  { label: 'Features', to: 'features' },
  { label: 'How It Works', to: 'how-it-works' },
  { label: 'Use Cases', to: 'use-cases' },
];

export default function Navbar({ onOpenAuth }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="navbar__inner container">
        {/* Logo */}
        <ScrollLink to="hero" smooth duration={600} className="navbar__logo" id="navbar-logo">
          <div className="navbar__logo-icon">
            <FiActivity size={18} />
          </div>
          <span>Stat<strong>Flow</strong></span>
        </ScrollLink>

        {/* Desktop Links */}
        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.to}>
              <ScrollLink
                to={link.to}
                smooth
                duration={600}
                offset={-80}
                className="navbar__link"
                activeClass="navbar__link--active"
                spy
              >
                {link.label}
              </ScrollLink>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="navbar__actions">
          {user ? (
            <div className="navbar__user">
              <span className="navbar__user-name">{user.name}</span>
              <RouterLink to="/dashboard" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                <FiLayout /> Dashboard
              </RouterLink>
            </div>
          ) : (
            <button className="btn btn-primary navbar__cta" id="navbar-cta" onClick={onOpenAuth}>
              Get Started Free
            </button>
          )}

          <button
            className="navbar__hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            id="navbar-hamburger"
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <ScrollLink
                    to={link.to}
                    smooth
                    duration={600}
                    offset={-80}
                    className="navbar__mobile-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </ScrollLink>
                </li>
              ))}
              <li>
                {user ? (
                  <RouterLink to="/dashboard" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Go to Dashboard
                  </RouterLink>
                ) : (
                  <button className="btn btn-primary" onClick={() => { setMobileOpen(false); onOpenAuth(); }} style={{ width: '100%', justifyContent: 'center' }}>
                    Get Started Free
                  </button>
                )}
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
