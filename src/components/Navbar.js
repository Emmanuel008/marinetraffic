import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const location = useLocation(); // eslint-disable-line no-unused-vars

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => {
    setMenuOpen(false);
    setTrackingOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src="/image/mojahero.jpeg" alt="Marine Traffic Logo" className="logo-img" />
          <span className="navbar-brand">
            <span className="brand-name">MarineTraffic Group</span>
            <span className="brand-tagline">Where Local Meets Global</span>
          </span>
        </Link>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" onClick={closeMenu}>Home</Link>
          </li>
          <li>
            <Link to="/about" onClick={closeMenu}>About Us</Link>
          </li>
          <li>
            <Link to="/services" onClick={closeMenu}>Services</Link>
          </li>
          <li
            className="nav-item-dropdown"
            onMouseEnter={() => setTrackingOpen(true)}
            onMouseLeave={() => setTrackingOpen(false)}
          >
            <button
              type="button"
              className={`nav-dropdown-trigger ${trackingOpen ? 'open' : ''}`}
              onClick={() => setTrackingOpen((prev) => !prev)}
              aria-expanded={trackingOpen}
              aria-haspopup="true"
            >
              Tracking
              <span className="nav-dropdown-chevron" aria-hidden>▼</span>
            </button>
            <ul className={`nav-dropdown ${trackingOpen ? 'open' : ''}`}>
              <li>
                <a href="https://www.marinetraffic.com" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Vessel</a>
              </li>
              <li>
                <a href="https://www.track-trace.com/" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Cargo</a>
              </li>
            </ul>
          </li>
          <li>
            <Link to="/contact" onClick={closeMenu}>Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
