import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay, FiTrendingUp, FiCpu, FiDatabase } from 'react-icons/fi';
import './Hero.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] },
});

const mockData = [
  { label: 'Avg Student Score', value: '86.4%', change: 'up', color: '#10B981' },
  { label: 'Weekly Rainfall', value: '12.4mm', change: 'down', color: '#4F8EF7' },
  { label: 'Social Engagement', value: '+42%', change: 'up', color: '#9F6FFF' },
  { label: 'System Uptime', value: '99.9%', change: 'up', color: '#F59E0B' },
];

export default function Hero({ onOpenAuth, onOpenDemo }) {
  return (
    <section id="hero" className="hero">
      <div className="bg-grid" />
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      <div className="container hero__container">
        {/* Left: Text */}
        <div className="hero__content">
          <motion.div {...fadeUp(0.1)}>
            <span className="section-badge">
              <span className="hero__badge-dot" />
              Automated Data Intelligence
            </span>
          </motion.div>

          <motion.h1 className="hero__headline" {...fadeUp(0.25)}>
            Automate Your Data.{' '}
            <span className="gradient-text">Visualize Your World.</span>
          </motion.h1>

          <motion.p className="hero__sub" {...fadeUp(0.4)}>
            A powerful platform that automatically collects, organizes, and generates real-time insights from any data source — from student performance to weather tracking and social media analytics.
          </motion.p>

          <motion.div className="hero__actions" {...fadeUp(0.55)}>
            <button className="btn btn-primary" id="hero-cta-primary" onClick={onOpenAuth}>
              Start for Free <FiArrowRight size={16} />
            </button>
            <button className="btn btn-secondary hero__play-btn" id="hero-cta-demo" onClick={onOpenDemo}>
              <span className="hero__play-icon"><FiPlay size={12} /></span>
              Watch Demo
            </button>
          </motion.div>

          <motion.div className="hero__trust" {...fadeUp(0.7)}>
            <span>Powering insights for</span>
            <div className="hero__logos">
              {['Universities', 'Meteorologists', 'Marketing Agencies', 'Researchers'].map((l) => (
                <span key={l} className="hero__logo-pill">{l}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Dashboard Mockup */}
        <motion.div
          className="hero__mockup"
          initial={{ opacity: 0, x: 60, rotateY: -8 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <div className="dashboard-card">
            <div className="dashboard-header">
              <div className="dashboard-header__left">
                <div className="dashboard-dot green" />
                <div className="dashboard-dot yellow" />
                <div className="dashboard-dot red" />
              </div>
              <span className="dashboard-title">StatFlow Dashboard</span>
              <span className="tag" style={{ fontSize: '0.7rem', padding: '3px 10px' }}>Live</span>
            </div>

            {/* Chart Area */}
            <div className="dashboard-chart">
              <div className="chart-label">Compiled Records / Day</div>
              <svg viewBox="0 0 300 80" className="chart-svg">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F8EF7" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#4F8EF7" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,60 L30,50 L60,45 L90,30 L120,38 L150,20 L180,15 L210,8 L240,12 L270,5 L300,3 L300,80 L0,80 Z"
                  fill="url(#chartGrad)" />
                <path d="M0,60 L30,50 L60,45 L90,30 L120,38 L150,20 L180,15 L210,8 L240,12 L270,5 L300,3"
                  fill="none" stroke="#4F8EF7" strokeWidth="2" strokeLinecap="round" />
                <circle cx="300" cy="3" r="4" fill="#4F8EF7" />
              </svg>
            </div>

            {/* Stats Grid */}
            <div className="dashboard-stats">
              {mockData.map((d) => (
                <div className="dashboard-stat" key={d.label}>
                  <span className="dashboard-stat__label">{d.label}</span>
                  <span className="dashboard-stat__value" style={{ color: d.color }}>
                    {d.value}
                  </span>
                  <span className={`dashboard-stat__change ${d.change}`}>
                    {d.change === 'up' ? '▲' : '▼'}
                  </span>
                </div>
              ))}
            </div>

            {/* Processing Bar */}
            <div className="dashboard-processing">
              <div className="dashboard-processing__header">
                <FiCpu size={12} />
                <span>Auto-compiling 1.2M records...</span>
                <span className="dashboard-processing__pct">94%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar__fill" style={{ width: '94%' }} />
              </div>
            </div>

            {/* Mini Data Stream */}
            <div className="data-stream">
              {[
                '✓ Collected 450 new student records',
                '✓ Organized incoming weather API data',
                '✓ Generated daily performance statistics',
                '⟳ Updating real-time dashboard...',
              ].map((line, i) => (
                <div key={i} className="data-stream__line mono" style={{ animationDelay: `${i * 0.3}s` }}>
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* Floating badges */}
          <div className="hero__float hero__float--1">
            <FiTrendingUp size={14} style={{ color: '#10B981' }} />
            <span>99.8% Accuracy</span>
          </div>
          <div className="hero__float hero__float--2">
            <FiDatabase size={14} style={{ color: '#9F6FFF' }} />
            <span>10M+ records/min</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
