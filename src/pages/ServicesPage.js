import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import '../styles/ServicesPage.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportOptions } from '../utils/animations';
import {
  FaFileImport, FaFileExport, FaShippingFast, FaComments,
  FaFileAlt, FaStamp, FaBoxOpen, FaRoute, FaAnchor,
  FaClipboardList, FaSearchLocation, FaGlobeAfrica, FaChartLine,
} from 'react-icons/fa';

const heroSlides = [
  'slide7.jpeg',
  'slide8.jpeg',
  'slide9.jpeg',
  'slide10.jpeg',
  'slide11.jpeg',
];

const services = [
  {
    id: 'import',
    image: 'import.jpeg',
    icon: <FaFileImport />,
    title: 'Import Clearing',
    intro: 'We assist businesses in clearing imported goods quickly and efficiently through customs.',
    items: [
      { icon: <FaFileAlt />,       text: 'Import documentation preparation' },
      { icon: <FaStamp />,         text: 'Customs declaration processing' },
      { icon: <FaClipboardList />, text: 'Duty and tax compliance' },
      { icon: <FaBoxOpen />,       text: 'Cargo release coordination' },
      { icon: <FaAnchor />,        text: 'Port clearance' },
    ],
  },
  {
    id: 'export',
    image: 'master 3.jpeg',
    icon: <FaFileExport />,
    title: 'Export Services',
    intro: 'We support exporters in managing logistics and documentation for international shipments.',
    items: [
      { icon: <FaFileAlt />,       text: 'Export documentation' },
      { icon: <FaShippingFast />,  text: 'Shipping coordination' },
      { icon: <FaStamp />,         text: 'Customs export clearance' },
      { icon: <FaBoxOpen />,       text: 'Cargo handling and transport arrangement' },
    ],
  },
  {
    id: 'transit',
    image: 'master 6.jpeg',
    icon: <FaRoute />,
    title: 'Transit Cargo Services',
    intro: 'We manage cargo passing through the country to neighboring destinations.',
    items: [
      { icon: <FaFileAlt />,        text: 'Transit documentation' },
      { icon: <FaStamp />,          text: 'Customs processing' },
      { icon: <FaSearchLocation />, text: 'Cargo monitoring and tracking' },
      { icon: <FaGlobeAfrica />,    text: 'Cross-border logistics coordination' },
    ],
  },
  {
    id: 'consultation',
    image: 'master 9.jpeg',
    icon: <FaComments />,
    title: 'Logistics Consultation',
    intro: 'We provide expert guidance on all aspects of international trade logistics.',
    items: [
      { icon: <FaClipboardList />, text: 'Customs regulations' },
      { icon: <FaShippingFast />,  text: 'Shipping procedures' },
      { icon: <FaFileAlt />,       text: 'Import/export compliance' },
      { icon: <FaChartLine />,     text: 'Logistics planning' },
    ],
  },
];

function ServicesPage() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const base = process.env.PUBLIC_URL + '/image/';

  return (
    <div className="services-page">
      <Navbar />

      {/* Page Hero — sliding background */}
      <div className="sp-hero">
        <div className="sp-hero-slides">
          {heroSlides.map((src, i) => (
            <div
              key={src}
              className={`sp-hero-slide ${i === slideIndex ? 'sp-hero-slide--active' : ''}`}
              style={{ backgroundImage: `url(${base}${src})` }}
              aria-hidden={i !== slideIndex}
            />
          ))}
        </div>
        <div className="sp-hero-overlay" />
        <motion.div
          className="sp-hero-content"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 className="sp-hero-title" variants={fadeUp}>Our Services</motion.h1>
          <motion.div className="sp-hero-divider" variants={fadeUp} />
          <motion.p className="sp-hero-caption" variants={fadeUp}>
          From Customs Documentation and Cargo Clearance to Freight Forwarding and Delivery Coordination, our team is committed to providing Reliable Logistics Solutions that keep your supply chain moving.
          </motion.p>
        </motion.div>
      </div>

      <main className="sp-main">
        {services.map((svc, i) => (
          <motion.section
            key={svc.id}
            id={svc.id}
            className={`sp-service ${i % 2 !== 0 ? 'sp-service--reverse' : ''}`}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {/* Image */}
            <motion.div className="sp-img-wrap" variants={i % 2 !== 0 ? fadeRight : fadeLeft}>
              <div className="sp-img-frame">
                <img
                  src={`${process.env.PUBLIC_URL}/image/${svc.image}`}
                  alt={svc.title}
                  className="sp-img"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div className="sp-content" variants={i % 2 !== 0 ? fadeLeft : fadeRight}>
              <div className="sp-icon-wrap">
                <span className="sp-icon">{svc.icon}</span>
              </div>
              <h2 className="sp-title">{svc.title}</h2>
              <div className="sp-rule" />
              <p className="sp-intro">{svc.intro}</p>
              <p className="sp-list-label">Our services include:</p>
              <ul className="sp-list">
                {svc.items.map((item, j) => (
                  <li key={j} className="sp-list-item">
                    <span className="sp-list-icon">{item.icon}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.section>
        ))}
      </main>

      <Footer />
    </div>
  );
}

export default ServicesPage;
