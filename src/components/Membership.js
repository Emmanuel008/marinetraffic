import { motion } from 'framer-motion';
import '../styles/Membership.css';
import { fadeUp, staggerContainer, viewportOptions } from '../utils/animations';

const members = [
  { src: 'member 1.jpeg', alt: 'Member 1' },
  { src: 'member2.jpeg', alt: 'Member 2' },
  { src: 'member3.jpeg', alt: 'Member 3' },
  { src: 'member 4.jpeg', alt: 'Member 4' },
  { src: 'member 5.png', alt: 'Member 5' },
];

function Membership() {
  const base = process.env.PUBLIC_URL + '/image/';

  return (
    <section className="membership" id="membership">
      <div className="membership-container">
        <motion.h2
          className="membership-title"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          Membership
        </motion.h2>
        <motion.div
          className="membership-rule"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        />
        <motion.div
          className="membership-logos"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {members.map((item, i) => (
            <motion.div
              key={item.src}
              className="membership-logo-wrap"
              variants={fadeUp}
            >
              <img
                src={`${base}${item.src}`}
                alt={item.alt}
                className="membership-logo"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Membership;
