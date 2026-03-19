import { useEffect } from 'react';
import { motion } from 'framer-motion';
import '../styles/Footer.css';
import { FaXTwitter, FaLinkedinIn, FaFacebookF } from 'react-icons/fa6';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { staggerContainer, fadeUp, viewportOptions } from '../utils/animations';

function Footer() {
  useEffect(() => {
    const widgetConfig = {
      apiKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhaUlkIjoiMTc3Mjk0NzA3Nzg2OC03OTgwMGUxMyIsInVzZXJJZCI6IjE3NzI3ODAzMzc5MTUtMmNkNTlhN2QiLCJ0eXBlIjoid2lkZ2V0IiwiaWF0IjoxNzcyOTQ3MDc5LCJleHAiOjE4MDQ0ODMwNzl9.bX9_GXM1FJbKkBKZW1vWjXkrFO7ZHUboicSqLZ91inA',
      assistantId: '1772947077868-79800e13',
      apiEndpoint: 'https://rafikiaicompany.com',
      autoFetchConfig: true,
      autoRefreshInterval: 0,
      fallbackConfig: {
        title: 'Marine traffic',
        subtitle: 'Customer Support',
        welcomeMessage: 'Hello! How can I assist you Today?',
        logoUrl: 'https://rafikiaicompany.com/uploads/widget-logos/1772947008601-1768219624956-1764231976276-chat.png',
        primaryColor: '#0B1F3A',
        position: 'bottom-right',
        showBranding: true,
        allowTranscript: true,
        allowAttachments: false,
      },
      debug: false,
    };

    function tryInit(retryCount, maxRetries) {
      if (window.RafikiChat && typeof window.RafikiChat.init === 'function') {
        try { window.RafikiChat.init(widgetConfig); } catch (e) { console.error('Rafiki init error', e); }
      } else if (retryCount < maxRetries) {
        setTimeout(() => tryInit(retryCount + 1, maxRetries), 200);
      }
    }

    if (window.RafikiChat && typeof window.RafikiChat.init === 'function') {
      tryInit(0, 10);
      return;
    }

    if (document.querySelector('script[src*="chat-widget.js"]')) {
      const interval = setInterval(() => {
        if (window.RafikiChat && typeof window.RafikiChat.init === 'function') {
          clearInterval(interval);
          tryInit(0, 10);
        }
      }, 100);
      setTimeout(() => clearInterval(interval), 10000);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://rafikiaicompany.com/widget/chat-widget.js?v=latest&t=${Date.now()}`;
    script.async = true;
    script.defer = true;
    script.onload = () => setTimeout(() => tryInit(0, 10), 100);
    script.onerror = () => console.error('Rafiki Chat Widget: Failed to load script.');
    document.head.appendChild(script);
  }, []);

  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <motion.div
          className="footer-container"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >

          {/* Col 1 — Brand */}
          <motion.div className="footer-brand" variants={fadeUp}>
            <div className="footer-logo-wrap">
              <img
                src={`${process.env.PUBLIC_URL}/image/mojahero.jpeg`}
                alt="MarineTraffic Group"
                className="footer-logo"
              />
              <span className="footer-brand-name">MarineTraffic Group Limited</span>
            </div>
            <p className="footer-tagline">Where Local Meets Global</p>
            <div className="footer-socials">
              <a href="https://www.instagram.com/faithfulyabba/" aria-label="Instagram" className="footer-social"><FaInstagram /></a>
              <a href="#!" aria-label="LinkedIn"    className="footer-social"><FaLinkedinIn /></a>
              <a href="#!" aria-label="X / Twitter" className="footer-social"><FaXTwitter /></a>
              <a href="#!" aria-label="Facebook"    className="footer-social"><FaFacebookF /></a>
            </div>
          </motion.div>

          {/* Col 2 — Quick Links (external) */}
          <motion.div className="footer-col" variants={fadeUp}>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="https://www.ports.go.tz/index.php/en/" target="_blank" rel="noopener noreferrer">TPA</a></li>
              <li><a href="https://www.tra.go.tz/" target="_blank" rel="noopener noreferrer">TRA</a></li>
              <li><a href="https://www.tiseza.go.tz/" target="_blank" rel="noopener noreferrer">TIC</a></li>
              <li><a href="https://www.latra.go.tz/" target="_blank" rel="noopener noreferrer">LATRA</a></li>
              <li><a href="https://www.convert-me.com/en/" target="_blank" rel="noopener noreferrer"><span className="footer-nowrap">Weight and Measure</span></a></li>
            </ul>
          </motion.div>

          {/* Col 3 — Services */}
          <motion.div className="footer-col" variants={fadeUp}>
            <h4 className="footer-col-title">Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Import Clearing</a></li>
              <li><a href="#services">Export Logistics</a></li>
              <li><a href="#services">Transit Cargo</a></li>
              <li><a href="#services">Cargo Documentation</a></li>
            </ul>
          </motion.div>

          {/* Col 4 — Contact */}
          <motion.div className="footer-col" variants={fadeUp}>
            <h4 className="footer-col-title">Contact</h4>
            <ul className="footer-contact-list">
              <li>
                <FaMapMarkerAlt className="footer-contact-icon" />
                <span>One Stop Center Tower<br /> Sokoine Drive, <br />Dar es Salaam, Tanzania</span>
              </li>
              <li>
                <FaPhoneAlt className="footer-contact-icon" />
                <span><span className="footer-nowrap"> +255 742 716 932</span></span>
              </li>
              <li>
                <FaWhatsapp className="footer-contact-icon" />
                <span><span className="footer-nowrap"> +255 655 594 986 | +255 717 009 989</span></span>
              </li>
              <li>
                <FaEnvelope className="footer-contact-icon" />
                <span>info@marinetraffic.co.tz</span>
              </li>
            </ul>
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="footer-container">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} MarineTraffic Group Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
