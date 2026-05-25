import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiShield, FiLock, FiEye, FiAward } from 'react-icons/fi';
import './Security.css';

const pillars = [
  {
    icon: <FiLock size={22} />,
    title: 'AES-256 Encryption',
    description: 'All data encrypted at rest and in transit using industry-standard AES-256. Keys managed via HSM with customer-managed key option.',
    color: '#4F8EF7',
  },
  {
    icon: <FiShield size={22} />,
    title: 'SOC 2 Type II Certified',
    description: 'Audited annually by independent third parties. Our security controls meet the highest standards for availability, confidentiality, and integrity.',
    color: '#10B981',
  },
  {
    icon: <FiEye size={22} />,
    title: 'Full Audit Logging',
    description: 'Every data access, pipeline run, and configuration change is logged with user attribution, timestamps, and immutable storage.',
    color: '#9F6FFF',
  },
  {
    icon: <FiAward size={22} />,
    title: 'Multi-Framework Compliance',
    description: 'Out-of-the-box GDPR, CCPA, HIPAA, and ISO 27001 compliance controls. Data residency selection across 12 global regions.',
    color: '#F59E0B',
  },
];

const badges = ['SOC 2 Type II', 'ISO 27001', 'GDPR Ready', 'HIPAA Compliant', 'CCPA Compliant', 'PCI-DSS'];

export default function Security() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="security" className="security" ref={ref}>
      <div className="bg-grid" />
      <div className="security__orb" />
      <div className="container">
        <div className="security__inner">
          {/* Left */}
          <div className="security__left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
              <span className="section-badge">Enterprise Trust</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
              Security & compliance{' '}
              <span className="gradient-text">built in, not bolted on</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }}>
              Your statistical data is often sensitive — financial records, patient data, proprietary research. StatFlow was architected from day one with enterprise security as a core requirement, not an afterthought.
            </motion.p>

            {/* Compliance Badges */}
            <motion.div
              className="security__badges"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {badges.map((b) => (
                <div key={b} className="security__badge">
                  <FiShield size={12} style={{ color: '#10B981' }} />
                  {b}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Pillars */}
          <div className="security__pillars">
            {pillars.map((p, i) => (
              <motion.div
                className="card security__pillar"
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              >
                <div className="security__pillar-icon" style={{ color: p.color, background: `${p.color}18` }}>
                  {p.icon}
                </div>
                <div>
                  <h4 className="security__pillar-title">{p.title}</h4>
                  <p className="security__pillar-desc">{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
