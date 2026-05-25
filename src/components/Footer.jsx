import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiActivity, FiTwitter, FiLinkedin, FiGithub, FiArrowRight, FiCheck } from 'react-icons/fi';
import api from '../api/axios';
import './Footer.css';

const footerLinks = {
  Product: ['Features', 'How It Works', 'Use Cases', 'Pricing', 'Changelog'],
  Solutions: ['Education', 'Meteorology', 'Marketing', 'Research', 'Startups'],
  Resources: ['Documentation', 'API Reference', 'Data Guides', 'Blog', 'Case Studies'],
  Company: ['About', 'Careers', 'Security', 'Privacy Policy', 'Terms of Service'],
};

export default function Footer({ onOpenAuth, onOpenDemo }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    try {
      const res = await api.post('/newsletter', { email });
      setStatus(res.data.message);
      setEmail('');
    } catch (err) {
      setStatus('Subscription failed. Try again.');
    }
  };

  return (
    <footer className="footer" ref={ref} id="contact">
      {/* CTA Banner */}
      <motion.div
        className="footer__cta-banner"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="footer__cta-orb footer__cta-orb--1" />
        <div className="footer__cta-orb footer__cta-orb--2" />
        <div className="footer__cta-content">
          <h2 className="footer__cta-title">
            Ready to automate your{' '}
            <span className="gradient-text">data insights?</span>
          </h2>
          <p className="footer__cta-sub">
            Join thousands of teams who've eliminated manual data work forever. Free 14-day trial, no credit card required.
          </p>
          <div className="footer__cta-actions">
            <button className="btn btn-primary" id="footer-cta" onClick={onOpenAuth}>
              Start Free Trial <FiArrowRight size={16} />
            </button>
            <button className="btn btn-secondary" id="footer-demo" onClick={onOpenDemo}>
              Schedule a Demo
            </button>
          </div>
        </div>
      </motion.div>

      {/* Main Footer */}
      <div className="footer__main container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-icon">
                <FiActivity size={18} />
              </div>
              <span>Stat<strong>Flow</strong></span>
            </div>
            <p className="footer__brand-desc">
              Collect, organize, generate, and display data automatically. Built for every industry.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social" aria-label="Twitter" id="footer-twitter"><FiTwitter size={18} /></a>
              <a href="#" className="footer__social" aria-label="LinkedIn" id="footer-linkedin"><FiLinkedin size={18} /></a>
              <a href="#" className="footer__social" aria-label="GitHub" id="footer-github"><FiGithub size={18} /></a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div className="footer__col" key={group}>
              <h4 className="footer__col-title">{group}</h4>
              <ul className="footer__col-links">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="footer__col-link">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="footer__newsletter">
          <div>
            <h4 className="footer__newsletter-title">Stay up to date</h4>
            <p className="footer__newsletter-sub">Get the latest on data automation, product updates, and industry insights.</p>
          </div>
          <form className="footer__newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="your@company.com"
              className="footer__newsletter-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="footer-email-input"
              required
            />
            <button type="submit" className="btn btn-primary footer__newsletter-btn" id="footer-subscribe" disabled={status === 'loading'}>
              Subscribe
            </button>
          </form>
          {status && status !== 'loading' && (
            <div style={{ marginTop: '12px', fontSize: '0.85rem', color: status.includes('failed') ? '#EF4444' : '#10B981', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {!status.includes('failed') && <FiCheck />} {status}
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <span>© 2025 StatFlow, Inc. All rights reserved.</span>
          <div className="footer__bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
