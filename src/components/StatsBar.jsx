import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import './StatsBar.css';

const stats = [
  { value: 50, suffix: 'M+', label: 'Data Points Processed', color: '#4F8EF7' },
  { value: 99.9, suffix: '%', decimals: 1, label: 'Real-Time Accuracy', color: '#10B981' },
  { value: 150, suffix: '+', label: 'API Integrations', color: '#9F6FFF' },
  { value: 24, suffix: '/7', label: 'Live Monitoring', color: '#F59E0B' },
];

function AnimatedNumber({ end, duration = 2500, decimals = 0, suffix = '' }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCurrent(parseFloat((eased * end).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, decimals]);

  return <span>{current.toFixed(decimals)}{suffix}</span>;
}

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div className="stats-bar" ref={ref} id="stats">
      <div className="stats-bar__inner container">
        {stats.map((s, i) => (
          <div className="stats-bar__item" key={i}>
            <div className="stats-bar__value" style={{ color: s.color }}>
              {inView ? (
                <AnimatedNumber end={s.value} decimals={s.decimals || 0} suffix={s.suffix} />
              ) : (
                <span>0{s.suffix}</span>
              )}
            </div>
            <div className="stats-bar__label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
