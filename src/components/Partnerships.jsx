import React, { useState, useEffect } from 'react';
import '../styles/partnerships.css';
import { FaBus, FaHandshake, FaTicketAlt, FaClock, FaMapMarkerAlt, FaChevronLeft, FaChevronRight, FaPhone } from 'react-icons/fa';
import BookingNotice from './BookingNotice';

const Partnerships = () => {
  const [showBookingNotice, setShowBookingNotice] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const busPartners = [
    {
      name: "Pokhara Bus Association",
      routes: ["Pokhara-Kathmandu", "Pokhara-Chitwan", "Pokhara-Lumbini"],
      services: ["Tourist Deluxe", "Super Deluxe AC", "Regular AC"],
      schedule: "Daily departures at 7:00 AM & 7:30 PM"
    },
    {
      name: "Prithvi Highway Express",
      routes: ["Pokhara-Kathmandu Express", "Pokhara-Bandipur"],
      services: ["Tourist Bus", "Deluxe Bus"],
      schedule: "Daily departures at 7:00 AM"
    },
    {
      name: "Gandaki Transport Service",
      routes: ["Pokhara Local Routes", "Pokhara-Baglung", "Pokhara-Gorkha"],
      services: ["Local Deluxe", "Micro Bus"],
      schedule: "Multiple departures daily"
    }
  ];

  const handleBookingClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrevClick = () => {
    setCurrentIndex((prevIndex) => {
      if (isMobile) {
        return prevIndex === 0 ? busPartners.length - 1 : prevIndex - 1;
      }
      return prevIndex === 0 ? busPartners.length - 2 : prevIndex - 2;
    });
  };

  const handleNextClick = () => {
    setCurrentIndex((prevIndex) => {
      if (isMobile) {
        return prevIndex >= busPartners.length - 1 ? 0 : prevIndex + 1;
      }
      return prevIndex >= busPartners.length - 2 ? 0 : prevIndex + 2;
    });
  };

  const displayPartners = isMobile 
    ? [busPartners[currentIndex]]
    : busPartners.slice(currentIndex, currentIndex + 2);

  return (
    <section className="partnerships-section" id="partnerships">
      <div className="container">
        <h2 className="section-title">Our Partnerships</h2>
        <p className="section-description">
          We are proud to be associated with leading transport services in Nepal,
          ensuring comfortable and reliable travel experiences for our customers.
        </p>

        <div className="partners-container">
          <h3 className="partners-title"><FaHandshake className="icon" /> Bus Service Partners</h3>
          
          <div className="partners-carousel">
            <div className="partners-grid">
              {displayPartners.map((partner, index) => (
                <div key={currentIndex + index} className="partner-card">
                  <div className="partner-header">
                    <h4><FaBus className="icon-small" /> {partner.name}</h4>
                  </div>
                  <div className="partner-details">
                    <div className="detail-section">
                      <strong><FaMapMarkerAlt className="detail-icon" /> Popular Routes:</strong>
                      <ul>
                        {partner.routes.map((route, idx) => (
                          <li key={idx}>{route}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="detail-section">
                      <strong><FaBus className="detail-icon" /> Services:</strong>
                      <ul>
                        {partner.services.map((service, idx) => (
                          <li key={idx}>{service}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="schedule-info">
                      <FaClock className="detail-icon" /> {partner.schedule}
                    </div>
                  </div>
                  <button className="booking-button" onClick={handleBookingClick}>
                    <FaPhone /> Contact for Booking
                  </button>
                </div>
              ))}
            </div>

            <div className="navigation-buttons">
              <button 
                className="nav-button prev" 
                onClick={handlePrevClick}
                aria-label="Previous partners"
              >
                <FaChevronLeft />
              </button>
              <button 
                className="nav-button next" 
                onClick={handleNextClick}
                aria-label="Next partners"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnerships; 