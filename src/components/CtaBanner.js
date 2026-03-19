import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/CtaBanner.css';
import { fadeUp, staggerContainer, viewportOptions } from '../utils/animations';

const partners = [
  { src: 'dpworld.jpg', alt: 'DP World' },
  { src: 'TRA.png', alt: 'TRA' },
  { src: 'tpa.webp', alt: 'TPA' },
  { src: 'teagt.png', alt: 'Tanzania East Africa Gateway Terminal' },
];

function CtaBanner() {
  const base = process.env.PUBLIC_URL + '/image/';
  const [active, setActive] = useState(null);

  return (
    <div className="cta-wrap">
      <motion.section
        className="cta-banner cta-banner--partnership"
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={viewportOptions}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="cta-circles" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>

        <motion.div
          className="cta-partnership"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <motion.h2 className="cta-title cta-title--partnership" variants={fadeUp}>
            Partners
          </motion.h2>
          <motion.div className="cta-partner-logos" variants={fadeUp}>
            {partners.map((p) => (
              <motion.button
                key={p.src}
                type="button"
                className="cta-partner-logo-wrap"
                onClick={() => setActive(p)}
                whileHover={{ scale: 1.06, rotate: [0, -3, 3, -2, 2, 0], transition: { duration: 0.45 } }}
                whileTap={{ scale: 0.96 }}
              >
                <img
                  src={`${base}${p.src}`}
                  alt={p.alt}
                  className="cta-partner-logo"
                />
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

      </motion.section>

      <AnimatePresence>
        {active && (
          <motion.div
            className="partner-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="partner-lightbox"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={`${base}${active.src}`}
                alt={active.alt}
                className="partner-lightbox-img"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CtaBanner;
