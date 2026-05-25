import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './ROICalculator.css';

export default function ROICalculator() {
  const [analysts, setAnalysts] = useState(5);
  const [hoursPerWeek, setHoursPerWeek] = useState(15);
  const [hourlyRate, setHourlyRate] = useState(75);

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  // StatFlow saves ~85% of compilation time
  const savedHoursPerWeek = Math.round(analysts * hoursPerWeek * 0.85);
  const savedHoursPerYear = savedHoursPerWeek * 52;
  const moneySavedPerYear = savedHoursPerYear * hourlyRate;
  const moneySavedPerMonth = Math.round(moneySavedPerYear / 12);

  const formatMoney = (n) =>
    n >= 1000000
      ? `$${(n / 1000000).toFixed(1)}M`
      : `$${n.toLocaleString()}`;

  return (
    <section id="roi" className="roi" ref={ref}>
      <div className="bg-grid" />
      <div className="orb roi__orb" />
      <div className="container">
        <div className="section-header">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <span className="section-badge">ROI Calculator</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
            Calculate your{' '}
            <span className="gradient-text">time & cost savings</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }}>
            See how much StatFlow saves your team — in hours and dollars — based on your current manual process.
          </motion.p>
        </div>

        <motion.div
          className="roi__panel"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {/* Sliders */}
          <div className="roi__controls">
            <h3 className="roi__controls-title">Your Current Setup</h3>

            <div className="roi__control">
              <div className="roi__control-header">
                <label htmlFor="roi-analysts">Number of analysts</label>
                <span className="roi__control-val">{analysts}</span>
              </div>
              <input
                id="roi-analysts"
                type="range" min={1} max={50} value={analysts}
                onChange={(e) => setAnalysts(Number(e.target.value))}
                className="roi__slider"
                style={{ '--val': `${((analysts - 1) / 49) * 100}%` }}
              />
              <div className="roi__slider-labels"><span>1</span><span>50</span></div>
            </div>

            <div className="roi__control">
              <div className="roi__control-header">
                <label htmlFor="roi-hours">Hours spent on compilation per analyst / week</label>
                <span className="roi__control-val">{hoursPerWeek}h</span>
              </div>
              <input
                id="roi-hours"
                type="range" min={1} max={40} value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="roi__slider"
                style={{ '--val': `${((hoursPerWeek - 1) / 39) * 100}%` }}
              />
              <div className="roi__slider-labels"><span>1h</span><span>40h</span></div>
            </div>

            <div className="roi__control">
              <div className="roi__control-header">
                <label htmlFor="roi-rate">Average analyst hourly cost (USD)</label>
                <span className="roi__control-val">${hourlyRate}</span>
              </div>
              <input
                id="roi-rate"
                type="range" min={25} max={300} step={5} value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="roi__slider"
                style={{ '--val': `${((hourlyRate - 25) / 275) * 100}%` }}
              />
              <div className="roi__slider-labels"><span>$25</span><span>$300</span></div>
            </div>
          </div>

          {/* Results */}
          <div className="roi__results">
            <h3 className="roi__results-title">With StatFlow (85% time reduction)</h3>

            <div className="roi__result-primary">
              <div className="roi__result-amount">{formatMoney(moneySavedPerYear)}</div>
              <div className="roi__result-label">saved per year</div>
            </div>

            <div className="roi__result-secondary">
              <div className="roi__result-stat">
                <div className="roi__result-stat-val">{savedHoursPerWeek}h</div>
                <div className="roi__result-stat-label">hours freed / week</div>
              </div>
              <div className="roi__divider" />
              <div className="roi__result-stat">
                <div className="roi__result-stat-val">{savedHoursPerYear.toLocaleString()}h</div>
                <div className="roi__result-stat-label">hours freed / year</div>
              </div>
              <div className="roi__divider" />
              <div className="roi__result-stat">
                <div className="roi__result-stat-val">{formatMoney(moneySavedPerMonth)}</div>
                <div className="roi__result-stat-label">saved / month</div>
              </div>
            </div>

            <div className="roi__note">
              Based on an 85% average reduction in manual compilation time across StatFlow customers.
            </div>

            <a href="#contact" className="btn btn-primary roi__cta" id="roi-cta">
              Start Saving Today
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
