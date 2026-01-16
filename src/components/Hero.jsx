import React, { useEffect, useState, useCallback } from 'react';
// import '../styles/style.css';
// import './styles/style.css';
import '../styles/hero.css';
import { FaChevronLeft, FaChevronRight, FaArrowRight, FaCircle, FaMapMarkerAlt, FaCalendarAlt, FaStar, FaUsers } from 'react-icons/fa';
// import TrialTimer from './TrialTimer';

// Import international destination images
import dubaiImg from '../assets/dubai_abu_dhabi.jpeg';
import singaporeImg from '../assets/singapore.jpeg';
import thailandImg from '../assets/bangkok-temple-dawn-thailand.jpg';
import hongkongImg from '../assets/Hong-Kong-Disneyland.jpg';
import maldivesImg from '../assets/maldives.jpeg';

// Import national destination images
import everestImg from '../assets/Nepal-Mount-Everest-High-Definition-Wallpaper-88481.jpg';
import phewaLakeImg from '../assets/Nepal-Pokhara-Wooden-boats-on-Phewa-Lake.jpg';
import pashupatinathImg from '../assets/pashupatinath.jpeg';
import chitwanImg from '../assets/chitwan.jpg';
import lumbiniImg from '../assets/Lumbini.jpg';

const Hero = ({ paymentStatus }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const images = [
    // International Destinations
    {
      url: dubaiImg,
      title: "Dubai, UAE",
      subtitle: "City of Dreams",
      description: "Experience luxury and modernity in the heart of the desert. Visit the world's tallest building, shop in grand malls, and enjoy desert adventures."
    },
    {
      url: singaporeImg,
      title: "Singapore",
      subtitle: "Garden City",
      description: "Discover the perfect blend of nature and urban life. From Marina Bay Sands to Gardens by the Bay, experience Asia's most modern city."
    },
    {
      url: thailandImg,
      title: "Thailand",
      subtitle: "Land of Smiles",
      description: "Explore ancient temples, pristine beaches, and vibrant street life. Experience the warmth of Thai hospitality and rich cultural heritage."
    },
    {
      url: hongkongImg,
      title: "Hong Kong",
      subtitle: "Pearl of the Orient",
      description: "Where East meets West. Experience stunning skylines, traditional markets, and world-class entertainment."
    },
    {
      url: maldivesImg,
      title: "Maldives",
      subtitle: "Paradise on Earth",
      description: "Relax in overwater villas, swim in crystal-clear waters, and discover vibrant marine life in this tropical paradise."
    },
    // National Destinations
    {
      url: everestImg,
      title: "Mount Everest",
      subtitle: "Top of the World",
      description: "Trek to the legendary Everest Base Camp at 5,364m. Experience breathtaking views of the world's highest peak."
    },
    {
      url: phewaLakeImg,
      title: "Phewa Lake, Pokhara",
      subtitle: "Lake City's Jewel",
      description: "Enjoy peaceful boat rides with stunning reflections of the Annapurna range on crystal-clear waters."
    },
    {
      url: pashupatinathImg,
      title: "Pashupatinath Temple",
      subtitle: "Sacred Heritage",
      description: "Visit Nepal's most sacred Hindu temple, a UNESCO World Heritage site on the banks of the Bagmati River."
    },
    {
      url: chitwanImg,
      title: "Chitwan National Park",
      subtitle: "Wildlife Adventure",
      description: "Spot Bengal tigers, one-horned rhinos, and exotic birds in their natural habitat at this UNESCO World Heritage site."
    },
    {
      url: lumbiniImg,
      title: "Lumbini",
      subtitle: "Birthplace of Buddha",
      description: "Visit the sacred birthplace of Lord Buddha and explore peaceful gardens, monasteries, and ancient ruins."
    }
  ];

  const handleSlideChange = useCallback((newDirection) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setDirection(newDirection);

    setCurrentImageIndex((prevIndex) => {
      if (newDirection === 'next') {
        return prevIndex === images.length - 1 ? 0 : prevIndex + 1;
      } else {
        return prevIndex === 0 ? images.length - 1 : prevIndex - 1;
      }
    });

    setTimeout(() => setIsAnimating(false), 1200); // Match transition duration
  }, [isAnimating, images.length]);

  useEffect(() => {
    let interval;
    if (!isPaused) {
      interval = setInterval(() => {
        handleSlideChange('next');
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [handleSlideChange, isPaused]);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const shouldShowFullContent = windowWidth > 777;

  const getSlideClassName = (index) => {
    if (index === currentImageIndex) return 'active';
    
    if (direction === 'next') {
      if (index === (currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1)) {
        return 'prev';
      }
      if (index === (currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1)) {
        return 'next';
      }
    } else {
      if (index === (currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1)) {
        return 'next';
      }
      if (index === (currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1)) {
        return 'prev';
      }
    }
    
    return '';
  };

  const handleMouseEnter = () => {
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
  };

  // const badgeInfo = {
  //   destinations: {
  //     count: "20+",
  //     tooltip: "Explore over 20 unique destinations across Nepal"
  //   },
  //   tours: {
  //     count: "50+",
  //     tooltip: "Professional guided tours with expert local guides"
  //   },
  //   rating: {
  //     score: "4.9",
  //     count: "1000+",
  //     tooltip: "Rated 4.9/5 based on over 1000 happy travelers"
  //   }
  // };

  return (
    <section 
      id="home" 
      className="hero"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-slider">
        <div className="slider-container">
          {images.map((image, index) => (
            <div 
              key={index} 
              className={`slide ${getSlideClassName(index)}`}
            >
              <div className="image-container">
                <img 
                  src={image.url} 
                  alt={image.title}
                  className="slide-image"
                  loading={index === 0 ? "eager" : "lazy"}
                />
                <div className="image-overlay"></div>
              </div>
              
              <div className="hero-content">
                <div className="content-wrapper">
                  {/* <div className="timer-container">
                    <TrialTimer paymentStatus={paymentStatus} />
                  </div> */}
                  <h1>{image.title}</h1>
                  <div className="subtitle-wrapper">
                    <span className="subtitle-line"></span>
                    <p className="subtitle">{image.subtitle}</p>
                    <span className="subtitle-line"></span>
                  </div>
                  {shouldShowFullContent && (
                    <p className="description">{image.description}</p>
                  )}
                  <a href="#packages" className="cta-button">
                    Explore Our Packages
                    <FaArrowRight className="cta-icon" />
                  </a>
                </div>
              </div>
            </div>
          ))}

          <button 
            className="nav-button prev-button"
            onClick={() => handleSlideChange('prev')}
            disabled={isAnimating}
            aria-label="Previous slide"
          >
            <div className="button-content">
              <FaCircle className="button-bg" />
              <FaChevronLeft className="button-icon" />
            </div>
          </button>

          <button 
            className="nav-button next-button"
            onClick={() => handleSlideChange('next')}
            disabled={isAnimating}
            aria-label="Next slide"
          >
            <div className="button-content">
              <FaCircle className="button-bg" />
              <FaChevronRight className="button-icon" />
            </div>
          </button>

          <div className="slider-indicators-container">
            <div className="slider-indicators">
              {images.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${currentImageIndex === index ? 'active' : ''}`}
                  onClick={() => {
                    if (!isAnimating) {
                      const newDirection = index > currentImageIndex ? 'next' : 'prev';
                      setDirection(newDirection);
                      setCurrentImageIndex(index);
                      setIsAnimating(true);
                      setTimeout(() => setIsAnimating(false), 1200);
                    }
                  }}
                  disabled={isAnimating}
                  aria-label={`Go to slide ${index + 1}`}
                >
                  <div className="indicator-content">
                    <div className="indicator-dot"></div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 