import React from 'react';
import '../styles/certifications.css';
import { FaAward, FaCertificate } from 'react-icons/fa';

const Certifications = () => {
  const certifications = [
    {
      name: "Nepal Tourism Board",
      type: "Official Registration"
    },
    {
      name: "Pokhara Tourism Council",
      type: "Member Certificate"
    },
    {
      name: "Department of Transport Management",
      type: "Transport Operation License"
    },
    {
      name: "Nepal Association of Tour & Travel Agents",
      type: "NATTA Membership"
    }
  ];

  return (
    <section className="certifications-section" id="certifications">
      <div className="container">
        <h2 className="section-title">Our Certifications</h2>
        <p className="section-description">
          We hold prestigious certifications that reflect our commitment to quality, safety, and professional excellence in the tourism industry.
        </p>

        <div className="certifications-container">
          <h3 className="certifications-title"><FaAward className="icon" /> Official Certifications</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-card">
                <FaCertificate className="cert-icon" />
                <div className="certification-details">
                  <h4>{cert.name}</h4>
                  <p className="cert-type">{cert.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications; 