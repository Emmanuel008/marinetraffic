import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/Hero.css';
import { fadeUp, staggerContainer } from '../utils/animations';

const heroVideoSrc = `${process.env.PUBLIC_URL}/image/vido.mp4`;

function Hero() {
  return (
    <section className="hero" id="home">
      <video
        className="hero-video"
        src={heroVideoSrc}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
      <div className="hero-overlay" />

      <motion.div
        className="hero-content"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="hero-title" variants={fadeUp}>
          From Port to Client – Excellence in Motion
        </motion.h1>

        <motion.p className="hero-subtitle" variants={fadeUp}>
        Reliable Logistics Solutions for Import, Export and Transit Cargo 
        across International Borders.

        </motion.p>

        <motion.p className="hero-description" variants={fadeUp}>
        At MarineTraffic Group Limited, we deliver professional Customs 
        Clearing and Freight Forwarding services designed to simplify global 
        trade. Our experienced team ensures fast customs clearance, efficient
        cargo coordination, and reliable delivery from port to final destination.
        </motion.p>

        <motion.div variants={fadeUp}>
          <Link
            to="/request-quote"
            className="hero-cta"
            style={{ display: 'inline-block', textDecoration: 'none', color: 'inherit' }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Request a Quote
            </motion.span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
