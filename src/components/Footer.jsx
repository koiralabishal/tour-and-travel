import React, { useState } from 'react';
// import './Footer.css';
import '../styles/style.css';
import { 
  FaMapMarkerAlt, 
  FaPhoneVolume, 
  FaEnvelope, 
  FaClock, 
  FaFacebookF, 
  FaTiktok, 
  FaWhatsapp,
  FaChevronRight,
  FaChevronDown,
  FaShieldAlt,
  FaFileAlt,
  FaLock
} from 'react-icons/fa';

const Footer = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (dropdown) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Twins Brother Tours</h3>
            <p className="footer-description">
              Your trusted partner for exploring the world. We specialize in creating unforgettable travel experiences—international and domestic—with safety, comfort, and authenticity.
            </p>
            <div className="contact-info">
              <p>
                <FaMapMarkerAlt className="footer-icon" />
                <span>
                  <strong>Main Office:</strong><br />
                  Pokhara-8, Nagdhunga<br />
                  Pokhara, Nepal
                </span>
              </p>
              <p>
                <FaPhoneVolume className="footer-icon" />
                <span>
                  <strong>Call Us:</strong><br />
                  <a href="tel:+977-061-544307">061-544307</a> (Office)<br />
                  <a href="tel:+977-9860731806">+977-9860731806</a> (Mobile)<br />
                  <a href="tel:+977-9856044199">+977-9856044199</a> (Mobile)
                </span>
              </p>
              <p>
                <FaEnvelope className="footer-icon" />
                <span>
                  <strong>Email Us:</strong><br />
                  <a href="mailto:twinstravelspkr@gmail.com">twinstravelspkr@gmail.com</a>
                </span>
              </p>
              <p>
                <FaClock className="footer-icon" />
                <span>
                  <strong>Business Hours:</strong><br />
                  Sun-Fri: 9:00 AM - 7:00 PM<br />
                  Sat: 9:00 AM - 1:00 PM
                </span>
              </p>
            </div>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <div className="footer-links">
              <a href="#home" onClick={(e) => { e.preventDefault(); document.getElementById('home').scrollIntoView({ behavior: 'smooth' }); }}>
                <FaChevronRight className="footer-icon" /> Home
              </a>
              
              <div className="footer-links-section">
                <button 
                  className={`footer-link-button ${openDropdown === 'about' ? 'active' : ''}`}
                  onClick={() => toggleDropdown('about')}
                >
                  <FaChevronRight className="footer-icon" />
                  <span>About Us</span>
                  <FaChevronDown className={`chevron ${openDropdown === 'about' ? 'rotate' : ''}`} />
                </button>
                <div className={`footer-dropdown ${openDropdown === 'about' ? 'show' : ''}`}>
                  <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about').scrollIntoView({ behavior: 'smooth' }); }}>
                    <FaChevronRight className="footer-icon" /> Our Story
                  </a>
                  <a href="#partnerships" onClick={(e) => { e.preventDefault(); document.getElementById('partnerships').scrollIntoView({ behavior: 'smooth' }); }}>
                    <FaChevronRight className="footer-icon" /> Partnerships
                  </a>
                  <a href="#certifications" onClick={(e) => { e.preventDefault(); document.getElementById('certifications').scrollIntoView({ behavior: 'smooth' }); }}>
                    <FaChevronRight className="footer-icon" /> Certifications
                  </a>
                </div>
              </div>

              <div className="footer-links-section">
                <button 
                  className={`footer-link-button ${openDropdown === 'services' ? 'active' : ''}`}
                  onClick={() => toggleDropdown('services')}
                >
                  <FaChevronRight className="footer-icon" />
                  <span>Services</span>
                  <FaChevronDown className={`chevron ${openDropdown === 'services' ? 'rotate' : ''}`} />
                </button>
                <div className={`footer-dropdown ${openDropdown === 'services' ? 'show' : ''}`}>
                  <a href="#packages" onClick={(e) => { e.preventDefault(); document.getElementById('packages').scrollIntoView({ behavior: 'smooth' }); }}>
                    <FaChevronRight className="footer-icon" /> Tour Packages
                  </a>
                  <a href="#visit-visa" onClick={(e) => { e.preventDefault(); document.getElementById('visit-visa').scrollIntoView({ behavior: 'smooth' }); }}>
                    <FaChevronRight className="footer-icon" /> Visit Visa
                  </a>
                </div>
              </div>

              <a href="#testimonials" onClick={(e) => { e.preventDefault(); document.getElementById('testimonials').scrollIntoView({ behavior: 'smooth' }); }}>
                <FaChevronRight className="footer-icon" /> Reviews
              </a>
              
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>
                <FaChevronRight className="footer-icon" /> Contact Us
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Emergency Support</h3>
            <div className="footer-description">
              Need immediate assistance? Our emergency team is available 24/7 to help you with any urgent matters during your travel.
            </div>
            <div className="footer-links">
              <a href="tel:+977-9860731806" className="emergency-link">
                <FaPhoneVolume className="footer-icon" /> 24/7 Emergency: +977-9860731806
              </a>
              {/* <a href="#" className="policy-link">
                <i className="fas fa-shield-alt"></i> Travel Insurance
              </a> */}
              {/* <a href="#" className="policy-link">
                <i className="fas fa-file-alt"></i> Terms & Conditions
              </a> */}
              {/* <a href="#" className="policy-link">
                <i className="fas fa-lock"></i> Privacy Policy
              </a> */}
            </div>
          </div>
        </div>

        <div className="copyright">
          <div className="social-icons">
            <a 
              href="https://www.facebook.com/profile.php?id=100049264186964&mibextid=ZbWKwL" 
              aria-label="Facebook" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FaFacebookF className="social-icon" />
            </a>
            {/* <a 
              href="#" 
              aria-label="Instagram" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i>
            </a> */}
            <a 
              href="https://www.tiktok.com/@twinsbrotherstravels?_t=ZS-8wyJbBSadUo&_r=1" 
              aria-label="TikTok" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FaTiktok className="social-icon" />
            </a>
            <a 
              href="tel:+9779860731806" 
              aria-label="WhatsApp" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="social-icon" />
            </a>
          </div>
          <div>
            &copy; {new Date().getFullYear()} Twins Brother Tours and Travels. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 