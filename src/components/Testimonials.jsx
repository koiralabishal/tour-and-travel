import React, { useState, useEffect } from 'react';
import '../styles/testimonials.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronLeft, 
  faChevronRight, 
  faStar, 
  faGlobeAmericas, 
  faMountain, 
  faQuoteLeft, 
  faCalendarAlt, 
  faCheckCircle, 
  faArrowRight 
} from '@fortawesome/free-solid-svg-icons';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 480);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const testimonials = [
    {
      name: "Sarah Anderson",
      country: "United States",
      rating: 4,
      trip: "Everest Base Camp Trek",
      text: "An absolutely life-changing experience in Nepal! The team went above and beyond during our EBC trek. The acclimatization schedule was perfect, and experiencing the Sherpa culture along the way was incredible. The views of Everest were breathtaking!",
      date: "March 2024"
    },
    {
      name: "Prabha Gautam",
      country: "Nepal",
      rating: 5,
      trip: "Dubai City Tour",
      text: "My first international trip with Twins Brother was amazing! The Dubai package was perfectly organized. From desert safari to Burj Khalifa, everything was well-planned. The local guide's knowledge and attention to detail made it special.",
      date: "September 2022"
    },
    {
      name: "David Chen",
      country: "Singapore",
      rating: 5,
      trip: "Annapurna Base Camp Trek",
      text: "The ABC trek was a perfect introduction to Nepal's Himalayas. Our guide was extremely knowledgeable about the mountains and local culture. The tea house arrangements and food were excellent. The sunrise view at ABC was worth every step!",
      date: "April 2020"
    },
    {
      name: "Rajesh Shrestha",
      country: "Nepal",
      rating: 5,
      trip: "Mardi Himal Trek",
      text: "As a local trekker, I was amazed by the professionalism of the team. The guide's knowledge of hidden trails and local culture made this trek extra special. The views of Machapuchare were breathtaking!",
      date: "October 2018"
    },
    {
      name: "Emma Thompson",
      country: "United Kingdom",
      rating: 4,
      trip: "Langtang Valley Trek",
      text: "The Langtang trek was incredible! Our guide was fantastic at explaining the local Tamang culture and Buddhist traditions. The post-earthquake reconstruction story of the valley was touching. A perfect mix of nature and cultural experience.",
      date: "March 2017"
    },
    {
      name: "Sabina Tamang",
      country: "Nepal",
      rating: 5,
      trip: "Thailand Adventure",
      text: "Wonderful international tour experience! The Thailand package was perfectly organized with a great mix of temples, beaches, and city experiences. The street food tour and cultural shows were highlights. Proud to travel internationally with a Nepali company!",
      date: "November 2016"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  const handlePrevClick = () => {
    setActiveIndex((current) => 
      current === 0 ? testimonials.length - 1 : current - 1
    );
  };

  const handleNextClick = () => {
    setActiveIndex((current) => 
      (current + 1) % testimonials.length
    );
  };

  const handleSwipe = (() => {
    let touchStart = 0;
    let touchEnd = 0;

    const handleTouchStart = (e) => {
      touchStart = e.targetTouches[0].clientX;
    };

    const handleTouchMove = (e) => {
      touchEnd = e.targetTouches[0].clientX;
    };

    const handleTouchEnd = () => {
      if (touchStart - touchEnd > 75) {
        handleNextClick();
      }
      if (touchStart - touchEnd < -75) {
        handlePrevClick();
      }
    };

    return {
      onTouchStart: handleTouchStart,
      onTouchMove: handleTouchMove,
      onTouchEnd: handleTouchEnd
    };
  })();

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">What Our Travelers Say</h2>
          <p className="section-description">
            Real experiences shared by our valued guests who explored Nepal and international destinations with us.
            Discover why travelers trust us for their adventures.
          </p>
        </div>

        <div className="testimonials-carousel">
          {!isMobile && (
            <button className="nav-button prev" onClick={handlePrevClick}>
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
          )}

          <div 
            className="testimonials-wrapper"
            {...handleSwipe}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`testimonial-card ${index === activeIndex ? 'active' : ''}`}
                style={{
                  transform: `translateX(${(index - activeIndex) * 100}%)`,
                  opacity: index === activeIndex ? 1 : 0
                }}
              >
                <div className="testimonial-content">
                  <div className="testimonial-header">
                    <div className="user-info">
                      <div className="user-details">
                        <h3>{testimonial.name}</h3>
                        <span className="country">
                          <FontAwesomeIcon icon={faGlobeAmericas} /> {testimonial.country}
                        </span>
                      </div>
                    </div>
                    <div className="rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FontAwesomeIcon key={i} icon={faStar} />
                      ))}
                    </div>
                  </div>

                  <div className="trip-info">
                    <FontAwesomeIcon icon={faMountain} />
                    <span>{testimonial.trip}</span>
                  </div>

                  <blockquote>
                    <FontAwesomeIcon icon={faQuoteLeft} className="quote-icon" />
                    {testimonial.text}
                  </blockquote>

                  <div className="testimonial-footer">
                    <span className="date">
                      <FontAwesomeIcon icon={faCalendarAlt} /> {testimonial.date}
                    </span>
                    <div className="verified">
                      <FontAwesomeIcon icon={faCheckCircle} />
                      <span className="verified-text">Verified Review</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!isMobile && (
            <button className="nav-button next" onClick={handleNextClick}>
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          )}

          {isMobile && (
            <div className="mobile-nav-buttons">
              <button className="nav-button prev" onClick={handlePrevClick}>
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
              <button className="nav-button next" onClick={handleNextClick}>
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>
          )}
        </div>

        <div className="carousel-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => handleDotClick(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <div className="testimonial-cta-modern">
          <div className="testimonial-cta-icon">
            <FontAwesomeIcon icon={faCheckCircle} />
          </div>
          <div className="testimonial-cta-content">
            <h3 className="testimonial-cta-heading">Ready to create your own memorable experience?</h3>
            <p className="testimonial-cta-desc">Let us help you plan your next adventure. Our team is ready to make your dream trip a reality!</p>
            <button 
              className="testimonial-cta-btn"
              onClick={() => {
                document.getElementById('packages').scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Start Planning Your Trip <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 