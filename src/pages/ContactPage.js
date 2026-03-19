import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaEnvelope, FaGlobe } from 'react-icons/fa';
import '../styles/ContactPage.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { fadeUp, staggerContainer, viewportOptions } from '../utils/animations';

const MAP_LINK = 'https://maps.app.goo.gl/p3rgpYuSZr6KPC4m8';

function ContactPage() {
  return (
    <div className="contact-page">
      <Navbar />

      {/* Page Hero */}
      <div
        className="cp-hero"
        style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/image/conta.jpeg)` }}
      >
        <div className="cp-hero-overlay" />
        <motion.div
          className="cp-hero-content"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="cp-hero-label" variants={fadeUp}>Get in Touch</motion.span>
          <motion.h1 className="cp-hero-title" variants={fadeUp}>Contact Us</motion.h1>
          <motion.div className="cp-hero-divider" variants={fadeUp} />
        </motion.div>
      </div>

      <main className="cp-main">
        <div className="cp-container">
          <div className="cp-two-col">
            {/* Left: Map */}
            <motion.section
              className="cp-map-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="cp-section-title">Our Location</h2>
              <div className="cp-map-wrap">
                <iframe
                  title="MarineTraffic Group office location"
                  src={`https://www.google.com/maps?q=One+Stop+Center+Tower+Sokoine+Drive+Dar+es+Salaam+Tanzania&output=embed`}
                  className="cp-map-iframe"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="cp-map-link"
              >
                Open in Google Maps
              </a>
            </motion.section>

            {/* Right: Contact info block (as per design) */}
            <motion.section
              className="cp-contact-block"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
            >
              <h2 className="cp-contact-heading">Contact</h2>
              <div className="cp-contact-body">
                <p className="cp-contact-line">MarineTraffic Group Limited</p>
                <div className="cp-contact-row">
                  <FaMapMarkerAlt className="cp-contact-icon" aria-hidden />
                  <p className="cp-contact-line">One Stop Center Tower &mdash; Sokoine Drive, Dar es Salaam &mdash; Tanzania</p>
                </div>
                <div className="cp-contact-row">
                  <FaPhoneAlt className="cp-contact-icon" aria-hidden />
                  <p className="cp-contact-line">
                    <a href="tel:+255742716932" className="cp-contact-link">+255 742 716 932</a>
                  </p>
                </div>
                <div className="cp-contact-row">
                  <FaWhatsapp className="cp-contact-icon" aria-hidden />
                  <p className="cp-contact-line cp-contact-nowrap">
                    <a href="https://wa.me/255655594986" className="cp-contact-link">+255 655 594 986</a>
                    <span className="cp-contact-sep"> | </span>
                    <a href="https://wa.me/255717009989" className="cp-contact-link">+255 717 009 989</a>
                  </p>
                </div>
                <div className="cp-contact-row">
                  <FaEnvelope className="cp-contact-icon" aria-hidden />
                  <p className="cp-contact-line">
                    <a href="mailto:info@marinetraffic.co.tz" className="cp-contact-link">info@marinetraffic.co.tz</a>
                  </p>
                </div>
                <div className="cp-contact-row">
                  <FaGlobe className="cp-contact-icon" aria-hidden />
                  <p className="cp-contact-line">
                    <a href="https://www.marinetraffic.co.tz" target="_blank" rel="noopener noreferrer" className="cp-contact-link">www.marinetraffic.co.tz</a>
                  </p>
                </div>
              </div>
            </motion.section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ContactPage;
