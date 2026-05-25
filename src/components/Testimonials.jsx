import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiStar } from 'react-icons/fi';
import './Testimonials.css';

const testimonials = [
  {
    quote: "StatFlow cut our monthly regulatory report compilation from 3 weeks to 6 hours. The accuracy is indistinguishable from our manual process — except now there are zero transcription errors.",
    name: 'Dr. Priya Anand',
    title: 'Head of Risk Analytics',
    company: 'Meridian Capital Partners',
    avatar: 'PA',
    color: '#4F8EF7',
    stars: 5,
  },
  {
    quote: "We process census microdata from 47 countries. Before StatFlow, harmonizing those datasets took an entire team six months. Now it's automated, reproducible, and takes two days.",
    name: 'Marcus Hellström',
    title: 'Director of Statistical Services',
    company: 'Nordic Statistics Institute',
    avatar: 'MH',
    color: '#10B981',
    stars: 5,
  },
  {
    quote: "The ROI was immediate. Our data science team used to spend 40% of their time on compilation busywork. StatFlow gave that time back so they could focus on actual analysis and insights.",
    name: 'Leila Okonkwo',
    title: 'VP of Data & Analytics',
    company: 'Nexus Health Systems',
    avatar: 'LO',
    color: '#9F6FFF',
    stars: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="testimonials" className="testimonials" ref={ref}>
      <div className="bg-grid" />
      <div className="container">
        <div className="section-header">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <span className="section-badge">Client Stories</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
            Trusted by teams doing{' '}
            <span className="gradient-text">serious statistical work</span>
          </motion.h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <motion.div
              className="card testimonials__card"
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 0.4, 0.25, 1] }}
            >
              {/* Stars */}
              <div className="testimonials__stars">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <FiStar key={j} size={14} fill="#F59E0B" style={{ color: '#F59E0B' }} />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="testimonials__quote">
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <div className="testimonials__author">
                <div
                  className="testimonials__avatar"
                  style={{ background: `${t.color}22`, color: t.color, borderColor: `${t.color}40` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="testimonials__name">{t.name}</div>
                  <div className="testimonials__role">{t.title} · {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
