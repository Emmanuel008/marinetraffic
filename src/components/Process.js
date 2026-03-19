import { motion } from 'framer-motion';
import '../styles/Process.css';
import { FaFileAlt, FaStamp, FaBoxOpen, FaTruck } from 'react-icons/fa';
import { fadeUp, scaleIn, staggerContainer, viewportOptions } from '../utils/animations';

const steps = [
  { number: '01', icon: <FaFileAlt />, title: 'Cargo Documentation', desc: 'Preparation and verification of all required shipping documents.' },
  { number: '02', icon: <FaStamp />,   title: 'Customs Clearance',   desc: 'Efficient handling of customs procedures and approvals.' },
  { number: '03', icon: <FaBoxOpen />, title: 'Cargo Handling',      desc: 'Safe coordination with port and warehouse operations.' },
  { number: '04', icon: <FaTruck />,   title: 'Delivery & Transit',  desc: 'Smooth transportation to the final destination.' },
];

function Process() {
  return (
    <section className="process" id="process">
      <div className="process-container">

        <motion.div
          className="process-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <span className="process-label">How It Works</span>
          <h2 className="process-title">Our Process</h2>
          <div className="process-divider" />
        </motion.div>

        <motion.div
          className="process-steps"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {steps.map((step, i) => (
            <motion.div
              className="process-step"
              key={i}
              variants={scaleIn}
              whileHover={{ y: -4 }}
            >
              {i < steps.length - 1 && <div className="process-connector" />}
              <div className="process-step-inner">
                <div className="process-num-wrap">
                  <span className="process-num">{step.number}</span>
                </div>
                <div className="process-icon-wrap">
                  <span className="process-icon">{step.icon}</span>
                </div>
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-desc">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Process;
