import React from 'react';
import '../styles/bookingNotice.css';
import { FaTimes, FaPhone, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

const BookingNotice = ({ onClose }) => {
  return (
    <div className="booking-notice">
      <button className="close-button" onClick={onClose}>
        <FaTimes />
      </button>
      
      <div className="notice-container">
        <h3>Booking Information</h3>
        <div className="notice-content">
          <p className="notice-text">
            <strong>Online Booking Coming Soon!</strong>
          </p>
          <p>Currently, you can book tickets through the following methods:</p>
          
          <div className="booking-methods">
            <div className="booking-method">
              <FaPhone className="method-icon" />
              <h4>Book by Phone</h4>
              <p>Call us for instant booking</p>
              <a href="tel:+977XXXXXXXXX" className="contact-link">+977-XXXXXXXXX</a>
            </div>

            <div className="booking-method">
              <FaMapMarkerAlt className="method-icon" />
              <h4>Visit Our Office</h4>
              <div className="office-details">
                <p>Twins Brother Tours and Travel</p>
                <p>Thamel, Kathmandu, Nepal</p>
                <p>Operating Hours: 9:00 AM - 6:00 PM</p>
                <p>(Sunday - Friday)</p>
              </div>
            </div>

            <div className="booking-method">
              <FaEnvelope className="method-icon" />
              <h4>Email Booking</h4>
              <p>Send your booking requirements</p>
              <a href="mailto:booking@twinsbrothertravel.com" className="contact-link">
                booking@twinsbrothertravel.com
              </a>
            </div>
          </div>

          <div className="booking-note">
            <p>
              <strong>Note:</strong> For guaranteed seat availability, we recommend booking at least 
              24 hours in advance. For group bookings (10+ passengers), please contact us directly 
              for special arrangements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingNotice; 