import React from 'react';
import '../styles/whyChooseUs.css';
import { FaGlobe, FaCertificate, FaHandHoldingHeart, FaShieldAlt, FaUsers, FaDollarSign, FaCheckCircle, FaAward, FaHeart, FaArrowRight } from 'react-icons/fa';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <FaGlobe className="reason-icon-svg" />,
      title: "Global Expertise",
      description: "With over 10 years of experience in both domestic and international tourism, our team ensures exceptional service across Nepal and worldwide destinations.",
      highlight: "10+ Years Experience"
    },
    {
      icon: <FaCertificate className="reason-icon-svg" />,
      title: "Government Registered",
      description: "We are fully licensed and registered with the Nepal Tourism Board and affiliated with international travel associations for worldwide operations.",
      highlight: "Licensed Operator"
    },
    {
      icon: <FaHandHoldingHeart className="reason-icon-svg" />,
      title: "Personalized Service",
      description: "Every journey is tailored to your preferences, whether you're exploring Nepal's Himalayas or traveling to international destinations.",
      highlight: "Custom Packages"
    },
    {
      icon: <FaShieldAlt className="reason-icon-svg" />,
      title: "Safety First",
      description: "Our comprehensive safety protocols and 24/7 support ensure your security and comfort throughout your journey, both locally and internationally.",
      highlight: "24/7 Support"
    },
    {
      icon: <FaUsers className="reason-icon-svg" />,
      title: "Global Network",
      description: "Our strong partnerships with local communities in Nepal and international travel providers ensure authentic and reliable experiences worldwide.",
      highlight: "Trusted Partners"
    },
    {
      icon: <FaDollarSign className="reason-icon-svg" />,
      title: "Competitive Pricing",
      description: "Get the best value for your travel with our transparent pricing and quality services, whether for domestic tours or international packages.",
      highlight: "Best Value"
    }
  ];

  return (
    <section id="services" className="why-choose-us">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Why Choose Us</span>
          <h2 className="section-title">Your Trusted Global Travel Partner</h2>
          <p className="section-description">
            Discover why thousands of travelers choose Twins Brother Tours & Travels 
            for their adventures, from Nepal's majestic Himalayas to exciting international destinations.
          </p>
        </div>

        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card">
              <div className="reason-icon">
                {reason.icon}
              </div>
              <div className="reason-content">
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
                <span className="highlight-badge">
                  {reason.highlight}
                </span>
              </div>
              <div className="hover-effect"></div>
            </div>
          ))}
        </div>

        {/* <div className="trust-indicators">
          <div className="trust-item">
            <FaCheckCircle className="trust-icon" />
            <span>100% Customer Satisfaction</span>
          </div>
          <div className="trust-item">
            <FaAward className="trust-icon" />
            <span>Award-Winning Service</span>
          </div>
          <div className="trust-item">
            <FaHeart className="trust-icon" />
            <span>2500+ Happy Travelers</span>
          </div>
        </div> */}

        <div className="cta-modern">
          <div className="cta-modern-icon">
            <FaCheckCircle />
          </div>
          <div className="cta-modern-content">
            <h3 className="cta-modern-heading">Ready to your adventurous tour?</h3>
            <p className="cta-modern-desc">Let us help you plan an unforgettable journey. Our team is here to assist you every step of the way.</p>
            <button 
              className="cta-modern-btn"
              onClick={() => {
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Contact Us Now <FaArrowRight className="arrow-icon" />
            </button>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default WhyChooseUs; 