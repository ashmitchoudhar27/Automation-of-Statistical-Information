import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FiDatabase, FiFilter, FiCpu, FiBarChart2, FiRefreshCw,
  FiZap, FiLock, FiGlobe
} from 'react-icons/fi';
import './Features.css';

const features = [
  {
    icon: <FiDatabase size={24} />,
    title: 'Automated Data Collection',
    description: 'Pull data effortlessly from APIs, webhooks, or file uploads. Stop manually entering data and let the system collect it continuously.',
    color: '#4F8EF7',
    tag: 'Collect',
  },
  {
    icon: <FiFilter size={24} />,
    title: 'Smart Organization',
    description: 'Raw data is messy. Our platform automatically cleans, categorizes, and organizes incoming streams into structured, queryable formats.',
    color: '#10B981',
    tag: 'Organize',
  },
  {
    icon: <FiCpu size={24} />,
    title: 'Generate Statistics',
    description: 'Transform organized data into powerful statistics and comprehensive reports. Run everything from simple averages to complex predictive models.',
    color: '#9F6FFF',
    tag: 'Generate',
  },
  {
    icon: <FiBarChart2 size={24} />,
    title: 'Real-Time Insights',
    description: 'View your data dynamically. As new information is collected, your charts, graphs, and dashboards update instantly to show real-time insights.',
    color: '#F59E0B',
    tag: 'Display',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] } },
};

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" className="features" ref={ref}>
      <div className="bg-grid" />
      <div className="orb features__orb" />
      <div className="container">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="section-badge">Core Capabilities</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Everything you need to{' '}
            <span className="gradient-text">automate statistics</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            A complete end-to-end platform. From raw input to publication-ready outputs — without touching a single formula.
          </motion.p>
        </div>

        <motion.div
          className="features__grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {features.map((f, i) => (
            <motion.div className="card features__card" key={i} variants={cardVariants}>
              <div className="features__icon" style={{ color: f.color, background: `${f.color}18` }}>
                {f.icon}
              </div>
              <div className="features__tag-row">
                <span className="features__tag" style={{ color: f.color, borderColor: `${f.color}30`, background: `${f.color}10` }}>
                  {f.tag}
                </span>
              </div>
              <h3 className="features__title">{f.title}</h3>
              <p className="features__desc">{f.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
