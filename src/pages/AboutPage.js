import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import '../styles/AboutPage.css';
import { FaShieldAlt, FaBolt, FaAnchor, FaHandshake, FaBullseye, FaEye } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { fadeUp, fadeLeft, fadeRight, scaleIn, staggerContainer, viewportOptions } from '../utils/animations';

const heroSlides = [
  'slide1.jpeg',
  'slide2.jpeg',
  'slide3.jpeg',
  'slide4.jpeg',
  'slide5.jpeg',
  'slide 6.jpeg',
];

const values = [
  { icon: <FaShieldAlt />, title: 'Integrity',            desc: 'We operate with honesty and transparency in every interaction.' },
  { icon: <FaBolt />,      title: 'Efficiency',           desc: 'We ensure timely and smooth cargo movement at every stage.' },
  { icon: <FaAnchor />,    title: 'Reliability',          desc: 'Clients trust us to handle their logistics needs with care.' },
  { icon: <FaHandshake />, title: 'Customer Commitment',  desc: 'We prioritize client satisfaction and long-term partnerships.' },
];

function AboutPage() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const base = process.env.PUBLIC_URL + '/image/';

  return (
    <div className="about-page">
      <Navbar />

      {/* Page Hero — sliding background */}
      <div className="ap-hero">
        <div className="ap-hero-slides">
          {heroSlides.map((src, i) => (
            <div
              key={src}
              className={`ap-hero-slide ${i === slideIndex ? 'ap-hero-slide--active' : ''}`}
              style={{ backgroundImage: `url(${base}${src})` }}
              aria-hidden={i !== slideIndex}
            />
          ))}
        </div>
        <div className="ap-hero-overlay" />
        <motion.div
          className="ap-hero-content"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 className="ap-hero-title" variants={fadeUp}>
            <span className="ap-hero-title-line">Reliable Customs Clearing &</span>
            <span className="ap-hero-title-line">Freight Forwarding Solutions</span>
          </motion.h1>
          <motion.div className="ap-hero-divider" variants={fadeUp} />
          <motion.p className="ap-hero-caption" variants={fadeUp}>
            We help businesses move cargo seamlessly across borders through efficient Import, Export and Transit Logistics Services, Ensuring Fast Customs Clearance and Reliable Cargo Handling.
          </motion.p>
        </motion.div>
      </div>

      <main className="ap-main">

        {/* Company Overview */}
        <section className="ap-section ap-overview">
          <motion.div
            className="ap-section-inner"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <motion.div className="ap-text-block" variants={fadeLeft}>
              <span className="ap-label">Company Overview</span>
              <h2 className="ap-title">Our Story</h2>
              <div className="ap-rule" />
              <p className="ap-body">We are a professional Customs Clearing and Freight Forwarding Company committed to providing Efficient and Reliable Logistics Solutions for Businesses involved in International Trade. Our expertise covers Import, Export and Transit cargo, ensuring smooth movement of goods through Ports, Airports, and Border Points. With a strong understanding of Customs Regulations and Logistics Coordination, We simplify complex procedures and ensure timely cargo clearance.</p>
              <p className="ap-body">Our team works closely with clients to deliver fast, compliant and cost-effective logistics services, allowing businesses to focus on growth while we manage the movement of their cargo. Whether by Air, Sea, or Land, we guarantee professional handling and dependable logistics support from Start to Finish.</p>
            </motion.div>
            <motion.div className="ap-image-block" variants={fadeRight}>
              <div className="ap-image-frame ap-video-frame">
                <video
                  className="ap-video"
                  src={`${process.env.PUBLIC_URL}/image/vido.mp4`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Our operations"
                />
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Mission & Vision */}
        <section className="ap-section ap-mv">
          <motion.div
            className="ap-mv-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {[
              { icon: <FaBullseye />, title: 'Our Mission', body: 'To provide efficient, transparent, and reliable clearing and forwarding services that support international trade and logistics operations.' },
              { icon: <FaEye />,      title: 'Our Vision',  body: 'To become a trusted logistics partner known for professionalism, reliability, and excellence in cargo clearance and forwarding services.' },
            ].map((card, i) => (
              <motion.div className="ap-mv-card" key={i} variants={scaleIn} whileHover={{ y: -4 }}>
                <div className="ap-mv-icon">{card.icon}</div>
                <h3 className="ap-mv-title">{card.title}</h3>
                <div className="ap-rule ap-rule--center" />
                <p className="ap-mv-body">{card.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Core Values */}
        <section className="ap-section ap-values">
          <motion.div
            className="ap-section-header"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <span className="ap-label">What Drives Us</span>
            <h2 className="ap-title">Our Core Values</h2>
            <div className="ap-rule ap-rule--center" />
          </motion.div>
          <motion.div
            className="ap-values-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {values.map((v, i) => (
              <motion.div className="ap-value-card" key={i} variants={scaleIn} whileHover={{ y: -6 }}>
                <div className="ap-value-icon-wrap">
                  <span className="ap-value-icon">{v.icon}</span>
                </div>
                <h3 className="ap-value-title">{v.title}</h3>
                <p className="ap-value-desc">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default AboutPage;
