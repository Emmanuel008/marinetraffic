import { motion } from 'framer-motion';
import '../styles/ProcessPage.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaComments, FaFileAlt, FaStamp, FaBoxOpen, FaTruck } from 'react-icons/fa';
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportOptions } from '../utils/animations';

const steps = [
  {
    number: '01',
    icon: <FaComments />,
    title: 'Consultation',
    desc: 'We assess your cargo needs and provide the best logistics solution tailored to your requirements.',
    image: 'moja1.jpeg',
  },
  {
    number: '02',
    icon: <FaFileAlt />,
    title: 'Documentation Preparation',
    desc: 'Our team prepares and verifies all required shipping documents to ensure full compliance.',
    image: 'doc.jpeg',
  },
  {
    number: '03',
    icon: <FaStamp />,
    title: 'Customs Clearance',
    desc: 'We manage all customs procedures to ensure your cargo meets all regulatory requirements.',
    image: 'import.jpeg',
  },
  {
    number: '04',
    icon: <FaBoxOpen />,
    title: 'Cargo Handling',
    desc: 'Coordination with port, warehouse, and transport providers for safe and efficient cargo handling.',
    image: 'transit.jpeg',
  },
  {
    number: '05',
    icon: <FaTruck />,
    title: 'Delivery or Transit',
    desc: 'Cargo is delivered or forwarded to its final destination efficiently and on schedule.',
    image: 'export.jpeg',
  },
];

function ProcessPage() {
  return (
    <div className="process-page">
      <Navbar />

      {/* Page Hero */}
      <div
        className="pp-hero"
        style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/image/hero.jpeg)` }}
      >
        <div className="pp-hero-overlay" />
        <motion.div
          className="pp-hero-content"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="pp-hero-label" variants={fadeUp}>Step by Step</motion.span>
          <motion.h1 className="pp-hero-title" variants={fadeUp}>How Our Service Works</motion.h1>
          <motion.div className="pp-hero-divider" variants={fadeUp} />
        </motion.div>
      </div>

      <main className="pp-main">

        {/* Intro */}
        <motion.div
          className="pp-intro-block"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <p className="pp-intro-text">
            From the first consultation to final delivery, we guide your cargo through every
            stage of the clearing and forwarding process with precision and care.
          </p>
        </motion.div>

        {/* Steps */}
        {steps.map((step, i) => (
          <motion.section
            key={i}
            className={`pp-step ${i % 2 !== 0 ? 'pp-step--reverse' : ''}`}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {/* Image */}
            <motion.div className="pp-img-wrap" variants={i % 2 !== 0 ? fadeRight : fadeLeft}>
              <div className="pp-img-frame">
                <img
                  src={`${process.env.PUBLIC_URL}/image/${step.image}`}
                  alt={step.title}
                  className="pp-img"
                />
                <div className="pp-img-num">{step.number}</div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div className="pp-step-content" variants={i % 2 !== 0 ? fadeLeft : fadeRight}>
              <div className="pp-step-icon-wrap">
                <span className="pp-step-icon">{step.icon}</span>
              </div>
              <div className="pp-step-meta">
                <span className="pp-step-num-label">Step {step.number}</span>
                <h2 className="pp-step-title">{step.title}</h2>
                <div className="pp-step-rule" />
                <p className="pp-step-desc">{step.desc}</p>
              </div>
            </motion.div>

            {/* Connector arrow (not on last) */}
            {i < steps.length - 1 && (
              <div className="pp-connector">
                <span className="pp-connector-line" />
                <span className="pp-connector-arrow">↓</span>
              </div>
            )}
          </motion.section>
        ))}

      </main>

      <Footer />
    </div>
  );
}

export default ProcessPage;
