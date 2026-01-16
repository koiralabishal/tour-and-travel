import React, { useEffect, useRef, useState } from 'react';
// import './About.css';
import '../styles/style.css';
import '../styles/About.css';
import laxmanImage from '../assets/laxman-thapa.jpg';
import ramImage from '../assets/ram-thapa.jpg';
import officeImage from '../assets/office-picture.jpg';
import Contact from './Contact';
import { 
  FaPlane, 
  FaBus, 
  FaTrain, 
  FaCar, 
  FaGlobe, 
  FaPassport,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaQuoteLeft,
  FaQuoteRight,
  FaUserTie,
  FaEnvelope,
  FaPhone
} from 'react-icons/fa';

const About = () => {
  const aboutRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);
  const [animatedStats, setAnimatedStats] = useState({
    experience: 0,
    travelers: 0,
    destinations: 0,
    satisfaction: 0
  });

  const stats = {
    experience: 10,
    travelers: 1000,
    destinations: 50,
    satisfaction: 100
  };

  const calculateParallax = (intensity) => {
    const x = (mousePosition.x - 0.5) * intensity;
    const y = (mousePosition.y - 0.5) * intensity;
    return `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { left, top, width, height } = aboutRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width;
      const y = (e.clientY - top) / height;
      setMousePosition({ x, y });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate stats when section becomes visible
            if (entry.target.classList.contains('stats-section')) {
              animateStats();
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
      }
    );

    const elements = aboutRef.current.querySelectorAll('.animate-on-scroll, .stats-section');
    elements.forEach((el) => observer.observe(el));

    aboutRef.current.addEventListener('mousemove', handleMouseMove);
    return () => {
      observer.disconnect();
      aboutRef.current?.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const animateStats = () => {
    const duration = 2000; // 2 seconds
    const steps = 50;
    const interval = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      
      setAnimatedStats({
        experience: Math.ceil((stats.experience * currentStep) / steps),
        travelers: Math.ceil((stats.travelers * currentStep) / steps),
        destinations: Math.ceil((stats.destinations * currentStep) / steps),
        satisfaction: Math.ceil((stats.satisfaction * currentStep) / steps)
      });

      if (currentStep === steps) {
        clearInterval(timer);
      }
    }, interval);
  };

  const founders = [
    {
      name: "Laxman Thapa",
      role: "Founder",
      image: laxmanImage,
      quote: "Leading the path to exceptional travel experiences",
      description: "With over a decade of experience in the travel industry, Laxman brings vision and leadership to our company.",
      social: {
        facebook: "https://www.facebook.com/laxu.thapa.7505?mibextid=ZbWKwL",
        instagram: "https://www.instagram.com/laxuthapamagar?igsh=eHI0NWt1bWtjZWkw",
        whatsapp: "tel:+977 985-6044199"
      }
    },
    {
      name: "Ram Thapa",
      role: "Co-founder",
      image: ramImage,
      quote: "Building bridges through tourism excellence",
      description: "Ram's expertise in international tourism has helped expand our global reach and partnerships.",
      social: {
        facebook: "https://www.facebook.com/share/15kEZKYYtg",
        whatsapp: "tel:+977 986-0731806"
      }
    }
  ];

  const services = [
    {
      icon: <FaPlane className="service-icon-svg" />,
      title: "Airline Tickets",
      description: "Book both domestic and international flights with major airlines worldwide. We offer competitive rates and handle group bookings efficiently.",
      color: "#FF6B6B"
    },
    {
      icon: <FaBus className="service-icon-svg" />,
      title: "Bus Tickets Nepal",
      description: "Comprehensive bus ticket booking service for all major routes within Nepal, including tourist buses and deluxe services.",
      color: "#4ECDC4"
    },
    {
      icon: <FaTrain className="service-icon-svg" />,
      title: "Indian Railway Bookings",
      description: "Hassle-free train ticket reservations for all major routes across India through IRCTC. We handle both regular and tatkal bookings.",
      color: "#45B7D1"
    },
    {
      icon: <FaCar className="service-icon-svg" />,
      title: "Vehicle Rental",
      description: "Wide range of vehicles available for rent, from cars to buses. Perfect for both short trips and long-term travel needs in Nepal.",
      color: "#96CEB4"
    },
    {
      icon: <FaGlobe className="service-icon-svg" />,
      title: "Tour Packages",
      description: "Comprehensive domestic and international tour packages covering Nepal's wonders and global destinations. From trekking to cultural experiences.",
      color: "#FF7F50"
    },
    {
      icon: <FaPassport className="service-icon-svg" />,
      title: "Visit Visa Solutions",
      description: "Expert assistance with visa applications for multiple countries. We handle documentation, processing, and provide guidance throughout.",
      color: "#6C63FF"
    }
  ];

  return (
    <section id="about" className="about" ref={aboutRef}>
      <div className="container">
        <h2 className="animate-on-scroll visible">Discover Our Story</h2>
        
        <div className="about-text-section">
          <p className="animate-on-scroll visible">
            Welcome to Twins Brother Tours and Travels, your comprehensive travel partner for both domestic and international journeys. Founded by Laxman Thapa and joined by his brother Ram Thapa, we bring double the dedication and expertise to make your travel experiences truly unforgettable, whether in Nepal or around the globe.
          </p>
          
          <p className="animate-on-scroll visible">
            Our journey began in 2072 B.S. (2015 A.D.) when we first opened our doors to travelers. In 2074 B.S. (2017 A.D.), we achieved a significant milestone by becoming officially registered and licensed, marking our commitment to professional excellence in both domestic and international tourism sectors.
          </p>

          <p className="animate-on-scroll visible">
            With 10+ years of experience under our belt, we've grown from a small family venture to a trusted global travel company. Our deep local knowledge of Nepal, combined with extensive international partnerships, allows us to create immersive experiences ranging from the mighty Himalayas to exciting destinations worldwide, including India, Thailand, Dubai, Singapore, and beyond.
          </p>

          <p className="animate-on-scroll visible">
            At Twins Brother Tours and Travels, we believe that every journey should be as unique as the traveler themselves. Our commitment to personalized service means that we take the time to understand your dreams and preferences, whether you're seeking adventures in Nepal, planning a visit to Southeast Asia, or exploring European destinations. From transportation and accommodations to visa services and tour packages, we handle every aspect of your journey with utmost care and professionalism.
          </p>
        </div>

        <div className="office-section animate-on-scroll visible">
          <div className="office-image-container">
            <img 
              src={officeImage} 
              alt="Twins Brother Tours and Travels Office" 
              className="office-image"
            />
          </div>
          <div className="office-text">
            <h3>Our Office</h3>
            <p>Visit us at our modern office space where we turn your travel dreams into reality. Our dedicated team is ready to assist you with all your travel needs.</p>
          </div>
        </div>

        <div className="founders-section">
          <h3 className="section-title animate-on-scroll visible">Meet Our Leadership Team</h3>
          <div className="founders-cards">
            {founders.map((founder, idx) => (
              <div className="founder-card-modern animate-on-scroll" key={idx}>
                <div className="founder-image-modern">
                  <img src={founder.image} alt={founder.name} />
                </div>
                <div className="founder-info-modern">
                  <h3>{founder.name}</h3>
                  <span className="founder-role-modern">{founder.role}</span>
                  {founder.quote && (
                    <div className="founder-quote-modern">&ldquo;{founder.quote}&rdquo;</div>
                  )}
                  <p className="founder-description-modern">{founder.description}</p>
                  <div className="founder-social-modern">
                    {founder.social.facebook && (
                      <a href={founder.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                        <FaFacebookF />
                      </a>
                    )}
                    {founder.social.instagram && (
                      <a href={founder.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <FaInstagram />
                      </a>
                    )}
                    {founder.social.whatsapp && (
                      <a href={founder.social.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                        <FaWhatsapp />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="services-section animate-on-scroll">
          <h3 className="section-title animate-on-scroll visible">Our Services & Expertise</h3>
          <div className="services-grid">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="service-card"
                style={{ '--service-color': service.color }}
              >
                <div className="service-icon">
                  {service.icon}
                </div>
                <div className="service-content">
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;