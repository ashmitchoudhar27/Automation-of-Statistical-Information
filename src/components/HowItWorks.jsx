import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiLink, FiSliders, FiCpu, FiSend } from 'react-icons/fi';
import './HowItWorks.css';

const steps = [
  {
    number: '01',
    icon: <FiLink size={28} />,
    title: 'Collect Data Automatically',
    description: 'Hook up your data sources once. We continuously pull in your raw data — whether it’s student grades, weather sensors, or social metrics.',
    color: '#4F8EF7',
    details: ['REST & GraphQL APIs', 'Webhook listeners', 'Direct database connections', 'CSV / Excel uploads'],
  },
  {
    number: '02',
    icon: <FiSliders size={28} />,
    title: 'Organize & Clean',
    description: 'Stop dealing with messy spreadsheets. The platform automatically standardizes formats, handles missing values, and categorizes incoming streams.',
    color: '#9F6FFF',
    details: ['Auto-categorization', 'Format standardization', 'Duplicate removal', 'Outlier detection'],
  },
  {
    number: '03',
    icon: <FiCpu size={28} />,
    title: 'Generate Statistics',
    description: 'Transform raw numbers into meaningful statistics. Set up rules to automatically compute averages, trends, and complex predictive models.',
    color: '#10B981',
    details: ['Descriptive statistics', 'Trend forecasting', 'Custom formula builder', 'Automated PDF reports'],
  },
  {
    number: '04',
    icon: <FiSend size={28} />,
    title: 'Display Insights',
    description: 'View your data dynamically on beautiful, real-time dashboards. Share secure access links with your team or clients.',
    color: '#F59E0B',
    details: ['Live updating charts', 'Interactive filtering', 'Secure sharing links', 'Customizable layouts'],
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="how-it-works" className="hiw" ref={ref}>
      <div className="bg-grid" />
      <div className="container">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="section-badge">The Pipeline</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            From raw data to{' '}
            <span className="gradient-text">published statistics</span> in 4 steps
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            A fully automated pipeline that handles the heavy lifting, so you can focus on making decisions based on the data.
          </motion.p>
        </div>

        <div className="hiw__steps">
          {steps.map((step, i) => (
            <motion.div
              className="hiw__step"
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 0.4, 0.25, 1] }}
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hiw__connector">
                  <div className="hiw__connector-line" style={{ background: `linear-gradient(90deg, ${step.color}, ${steps[i+1].color})` }} />
                  <div className="hiw__connector-arrow" style={{ borderLeftColor: steps[i+1].color }} />
                </div>
              )}

              <div className="hiw__step-card card">
                {/* Number + Icon */}
                <div className="hiw__step-top">
                  <span className="hiw__step-num mono" style={{ color: step.color }}>{step.number}</span>
                  <div className="hiw__step-icon" style={{ color: step.color, background: `${step.color}18` }}>
                    {step.icon}
                  </div>
                </div>

                <h3 className="hiw__step-title">{step.title}</h3>
                <p className="hiw__step-desc">{step.description}</p>

                <ul className="hiw__step-details">
                  {step.details.map((d, j) => (
                    <li key={j} style={{ '--dot-color': step.color }}>
                      <span className="hiw__detail-dot" style={{ background: step.color }} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
