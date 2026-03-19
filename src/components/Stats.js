import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import '../styles/Stats.css';
import { FaClipboardCheck, FaSmile, FaCity, FaTrophy } from 'react-icons/fa';
import { scaleIn, staggerContainer, viewportOptions } from '../utils/animations';

const stats = [
  { icon: <FaClipboardCheck />, end: 1000, suffix: '+', label: 'Container Shipped' },
  { icon: <FaSmile />, end: 100, suffix: '+', label: 'Happy Clients' },
  { icon: <FaCity />, end: 8, suffix: '+', label: 'Destinations' },
  { icon: <FaTrophy />, end: 900, suffix: '+', label: 'Tons Per Month' },
];

const DURATION_MS = 2000;
const easeOutQuad = (t) => 1 - (1 - t) * (1 - t);

function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [values, setValues] = useState(stats.map(() => 0));
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!isInView || hasStarted.current) return;
    hasStarted.current = true;
    const targets = stats.map((s) => s.end);
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / DURATION_MS, 1);
      const eased = easeOutQuad(t);
      setValues(targets.map((tar) => Math.round(tar * eased)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isInView]);

  return (
    <section className="stats" id="stats">
      <div className="stats-container">
        <motion.div
          ref={ref}
          className="stats-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {stats.map((item, i) => (
            <motion.div
              className="stats-card"
              key={i}
              variants={scaleIn}
              whileHover={{ y: -4 }}
            >
              <div className="stats-icon-wrap">
                <span className="stats-icon">{item.icon}</span>
              </div>
              <p className="stats-number">
                {values[i].toLocaleString()}{item.suffix}
              </p>
              <p className="stats-label">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Stats;
