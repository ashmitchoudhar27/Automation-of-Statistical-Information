import React, { useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FiTrendingUp, FiActivity, FiGlobe, FiShoppingCart
} from 'react-icons/fi';
import './UseCases.css';

const tabs = [
  {
    id: 'education',
    icon: <FiActivity size={18} />,
    label: 'Education',
    headline: 'Student Performance Statistics',
    description: 'Automatically pull data from LMS platforms to track attendance, grade distributions, and predictive student success metrics.',
    points: [
      'Real-time grade averages across districts',
      'Automated attendance flag generation',
      'Student cohort and subgroup analytics',
      'Predictive at-risk student monitoring',
    ],
    stat: { value: '10k+', label: 'student records organized daily' },
    color: '#4F8EF7',
  },
  {
    id: 'weather',
    icon: <FiGlobe size={18} />,
    label: 'Meteorology',
    headline: 'Weather Data Statistics',
    description: 'Collect incoming data from APIs and remote sensors to generate live climate trend reports and forecasting charts.',
    points: [
      'Live temperature, humidity, and pressure tracking',
      'Automated historical rainfall comparison charts',
      'Extreme weather threshold alerts',
      'Geographic heatmap generation',
    ],
    stat: { value: '99.9%', label: 'real-time data accuracy' },
    color: '#10B981',
  },
  {
    id: 'social',
    icon: <FiTrendingUp size={18} />,
    label: 'Marketing',
    headline: 'Social Media Analytics',
    description: 'Connect all your social accounts to instantly organize engagement rates, follower demographics, and post performance.',
    points: [
      'Cross-platform engagement rate calculation',
      'Automated weekly follower growth reports',
      'Audience demographic breakdown charts',
      'Optimal post timing predictions',
    ],
    stat: { value: '300+', label: 'social metrics tracked' },
    color: '#9F6FFF',
  },
];

export default function UseCases() {
  const [active, setActive] = useState('education');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const current = tabs.find((t) => t.id === active);

  return (
    <section id="use-cases" className="usecases" ref={ref}>
      <div className="bg-grid" />
      <div className="orb usecases__orb" />
      <div className="container">
        <div className="section-header">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <span className="section-badge">Industry Solutions</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
            Built for every <span className="gradient-text">data-driven industry</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }}>
            No matter the domain, StatFlow adapts to your data shapes, compliance requirements, and statistical methodology.
          </motion.p>
        </div>

        {/* Tab Buttons */}
        <motion.div
          className="usecases__tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              className={`usecases__tab ${active === tab.id ? 'usecases__tab--active' : ''}`}
              onClick={() => setActive(tab.id)}
              style={active === tab.id ? { '--tab-color': tab.color } : {}}
            >
              <span className="usecases__tab-icon">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Content Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="usecases__panel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <div className="usecases__panel-left">
              <h3 className="usecases__panel-title">{current.headline}</h3>
              <p className="usecases__panel-desc">{current.description}</p>
              <ul className="usecases__points">
                {current.points.map((p, i) => (
                  <li key={i}>
                    <span className="usecases__point-dot" style={{ background: current.color }} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="usecases__panel-right">
              <div className="usecases__stat-card" style={{ '--card-color': current.color, borderColor: `${current.color}25` }}>
                <div className="usecases__stat-value" style={{ color: current.color }}>
                  {current.stat.value}
                </div>
                <div className="usecases__stat-label">{current.stat.label}</div>
              </div>

              {/* Mini pipeline visual */}
              <div className="usecases__mini-pipeline">
                {['Raw Data', 'Clean', 'Compile', 'Report'].map((s, i) => (
                  <React.Fragment key={s}>
                    <div className="usecases__pipe-step" style={{ borderColor: `${current.color}40` }}>
                      <span style={{ color: current.color }} className="mono">{String(i + 1).padStart(2, '0')}</span>
                      <span>{s}</span>
                    </div>
                    {i < 3 && <div className="usecases__pipe-arrow" style={{ color: current.color }}>→</div>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
