import { motion } from 'framer-motion';
import '../styles/Services.css';
import { fadeUp, staggerContainer, scaleIn, viewportOptions } from '../utils/animations';

const services = [
  {
    id: 'import',
    image: 'import.jpeg',
    title: 'Import Clearing',
    description: 'We manage the entire import clearing process including documentation, customs procedures, and cargo release.',
  },
  {
    id: 'export',
    image: 'master 8.jpeg',
    title: 'Export Logistics',
    description: 'From documentation to cargo shipment, we help exporters move goods to global markets efficiently.',
  },
  {
    id: 'transit',
    image: 'master 6.jpeg',
    title: 'Transit Cargo Handling',
    description: 'Secure and reliable transit logistics for cargo passing through regional ports and borders.',
  },
  {
    id: 'doc',
    image: 'export.jpeg',
    title: 'Cargo Documentation',
    description: 'Professional assistance with shipping documentation, permits, and regulatory compliance.',
  },
];

function Services() {
  return (
    <section className="services" id="services">
      <div className="services-container">

        <motion.div
          className="services-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <span className="services-label">What We Do</span>
          <h2 className="services-title">Our Core Services</h2>
          <div className="services-divider" />
        </motion.div>

        <motion.div
          className="services-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {services.map((svc) => (
            <motion.div
              className="service-card"
              key={svc.id}
              variants={scaleIn}
              whileHover={{ y: -6 }}
            >
              <div className="service-card-img-wrap">
                <img
                  src={`${process.env.PUBLIC_URL}/image/${svc.image}`}
                  alt={svc.title}
                  className="service-card-img"
                />
                <div className="service-card-img-overlay" />
              </div>
              <div className="service-card-body">
                <h3 className="service-card-title">{svc.title}</h3>
                <div className="service-card-rule" />
                <p className="service-card-desc">{svc.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Services;
