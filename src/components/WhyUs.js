import { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/WhyUs.css';
import { FaUserTie, FaBolt, FaSearch, FaShip, FaHandshake, FaPlus, FaMinus } from 'react-icons/fa';
import { fadeUp, fadeLeft, staggerContainer, viewportOptions } from '../utils/animations';

const reasons = [
  { icon: <FaUserTie />, title: 'Experienced Logistics Professionals', desc: 'Our team brings years of hands-on expertise in international freight and customs operations.' },
  { icon: <FaBolt />,    title: 'Fast & Efficient Customs Clearance',  desc: 'We streamline customs procedures to minimise delays and keep your cargo moving.' },
  { icon: <FaSearch />,  title: 'Transparent Processes & Communication', desc: 'Clear, honest updates at every stage so you always know the status of your shipment.' },
  { icon: <FaShip />,    title: 'Reliable Cargo Handling & Tracking',  desc: 'Every consignment is handled with care and tracked from origin to final destination.' },
  { icon: <FaHandshake />, title: 'Strong Port & Transport Partnerships', desc: 'Deep-rooted relationships with port authorities and transport networks ensure smooth operations.' },
];

function WhyUs() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section className="whyus" id="why-us">
      <div className="whyus-container">
        {/* Left: image */}
        <motion.div
          className="whyus-image-wrap"
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <div className="whyus-image-frame">
            <img
              src={`${process.env.PUBLIC_URL}/image/yabba.jpeg`}
              alt="Global logistics and multi-modal transportation"
              className="whyus-image"
            />
          </div>
        </motion.div>

        {/* Right: caption (header + list) */}
        <div className="whyus-content">
          <motion.div
            className="whyus-header"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <span className="whyus-label">Our Advantage</span>
            <h2 className="whyus-title">Why Choose Us</h2>
            <div className="whyus-divider" />
          </motion.div>

          <motion.ul
            className="whyus-list"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {reasons.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <motion.li
                  className={`whyus-item ${isOpen ? 'whyus-item--open' : ''}`}
                  key={i}
                  variants={fadeLeft}
                >
                  <div className="whyus-icon-wrap">
                    <span className="whyus-icon">{item.icon}</span>
                  </div>
                  <div className="whyus-text">
                    <div className="whyus-item-head" onClick={() => toggle(i)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggle(i); }} aria-expanded={isOpen}>
                      <h3 className="whyus-item-title">{item.title}</h3>
                      <span className="whyus-toggle" aria-label={isOpen ? 'Collapse' : 'Expand'}>
                        {isOpen ? <FaMinus /> : <FaPlus />}
                      </span>
                    </div>
                    <motion.div
                      className="whyus-item-desc-wrap"
                      initial={false}
                      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="whyus-item-desc">{item.desc}</p>
                    </motion.div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

export default WhyUs;
