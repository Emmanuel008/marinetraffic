import { motion } from 'framer-motion';
import '../styles/About.css';
import { fadeLeft, fadeRight, staggerContainer, viewportOptions } from '../utils/animations';

function About() {
  return (
    <section className="about" id="about">
      <motion.div
        className="about-container"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {/* Image side */}
        <motion.div className="about-image-wrap" variants={fadeLeft}>
          <div className="about-image-frame">
            <img
              src={`${process.env.PUBLIC_URL}/image/aboutmaster.jpeg`}
              alt="Warehouse logistics"
              className="about-image"
            />
          </div>
        </motion.div>

        {/* Text side */}
        <motion.div className="about-content" variants={fadeRight}>
          <span className="about-label">About Us</span>
          <h2 className="about-title">A Tradition of Reliable Logistics</h2>
          <div className="about-divider" />
          <p className="about-body">
            Built on professionalism and experience, our company delivers
            dependable clearing and forwarding services. We combine modern
            logistics solutions with a strong foundation of trust and integrity
            to support businesses involved in international trade.
          </p>
          <p className="about-body">
            Our team ensures that every shipment is handled with precision,
            transparency, and efficiency.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default About;
