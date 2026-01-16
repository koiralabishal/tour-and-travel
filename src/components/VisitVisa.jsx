import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPassport, 
  faImage, 
  faFileAlt, 
  faMoneyCheck, 
  faBriefcase, 
  faShieldAlt, 
  faMapMarkerAlt, 
  faPhoneAlt, 
  faChevronLeft, 
  faChevronRight, 
  faExclamationCircle 
} from '@fortawesome/free-solid-svg-icons';
import '../styles/visitVisa.css';
// Import images
import dubaiImage from '../assets/tallest-building-in-dubai-1.jpg';
import thailandImage from '../assets/bangkok-temple-dawn-thailand.jpg';
import franceImage from '../assets/France-paris-burj-khalifa.jpg';
import italyImage from '../assets/italy-rome-things-to-do-guide.png';
import singaporeImage from '../assets/singapore-marina-bay.jpg';
import malaysiaImage from '../assets/malaysia.png';
import turkeyImage from '../assets/turkey.jpg';
import maldivesImage from '../assets/maldives.jpeg';
import hongkongImage from '../assets/hongkong-china.jpg';
import germanyImage from '../assets/germany-berlin.jpg';
import spainImage from '../assets/temple-barcelona-spain.png';

const CountryCard = ({ country }) => {
  return (
    <div className="country-card">
      <div className="country-image">
        <img src={country.image} alt={country.country} />
      </div>
      <div className="country-content">
        <h4>{country.country}</h4>
        <div className="country-overview">
          <p>{country.description}</p>
        </div>
        <div className="places-to-visit">
          <h5>Places to Visit:</h5>
          <ul>
            {country.places.map((place, index) => (
              <li key={index}>
                <FontAwesomeIcon icon={faMapMarkerAlt} />
                {place}
              </li>
            ))}
          </ul>
        </div>
        <button 
          className="contact-btn"
          onClick={() => {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <FontAwesomeIcon icon={faPhoneAlt} />
          Contact for Details
        </button>
      </div>
    </div>
  );
};

const VisitVisa = () => {
  const [activeTab, setActiveTab] = useState('requirements');
  const [asiaIndex, setAsiaIndex] = useState(0);
  const [europeIndex, setEuropeIndex] = useState(0);
  const [middleEastIndex, setMiddleEastIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [selectedVisa, setSelectedVisa] = useState(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const visaPackages = [
    {
      id: 1,
      country: 'Dubai (UAE)',
      category: 'middle-east',
      image: dubaiImage,
      description: 'Experience the luxury and adventure of Dubai with our hassle-free visit visa package. Perfect for shopping, sightseeing, and business.',
      places: [
        'Burj Khalifa',
        'Dubai Mall',
        'Palm Jumeirah',
        'Desert Safari'
      ]
    },
    {
      id: 2,
      country: 'Thailand',
      category: 'asia',
      image: thailandImage,
      description: 'Enjoy the beaches, temples, and vibrant culture of Thailand. Our package covers all visa requirements for a smooth journey.',
      places: [
        'Grand Palace Bangkok',
        'Phi Phi Islands',
        'Wat Arun Temple',
        'Phuket Beaches'
      ]
    },
    {
      id: 3,
      country: 'Singapore',
      category: 'asia',
      image: singaporeImage,
      description: "Discover Singapore's modern marvels and cultural heritage. We handle your visa process from start to finish.",
      places: [
        'Marina Bay Sands',
        'Gardens by the Bay',
        'Sentosa Island',
        'Universal Studios'
      ]
    },
    {
      id: 4,
      country: 'Hong Kong',
      category: 'asia',
      image: hongkongImage,
      description: 'Shop, dine, and explore Hong Kong. Our package covers all visa requirements for Indian travelers.',
      places: [
        'Victoria Peak',
        'Hong Kong Disneyland',
        'Tsim Sha Tsui',
        'Lantau Island'
      ]
    },
    {
      id: 5,
      country: 'Malaysia',
      category: 'asia',
      image: malaysiaImage,
      description: "From Kuala Lumpur to Langkawi, experience Malaysia's diversity. Our package includes all visa documentation.",
      places: [
        'Petronas Towers',
        'Batu Caves',
        'Langkawi Island',
        'Malacca City'
      ]
    },
    {
      id: 6,
      country: 'Maldives',
      category: 'asia',
      image: maldivesImage,
      description: 'Relax in the Maldives with our easy visa package. Perfect for honeymoons and family vacations.',
      places: [
        'Male City',
        'Maafushi Island',
        'Artificial Beach',
        'Underwater Restaurant'
      ]
    },
    {
      id: 7,
      country: 'France',
      category: 'europe',
      image: franceImage,
      description: 'Visit the romantic cities and beautiful countryside of France. Schengen visa support included in our package.',
      places: [
        'Eiffel Tower',
        'Louvre Museum',
        'Palace of Versailles',
        'French Riviera'
      ]
    },
    {
      id: 8,
      country: 'Italy',
      category: 'europe',
      image: italyImage,
      description: "Explore Italy's art, history, and cuisine. Our package helps you get your Schengen visa with ease.",
      places: [
        'Colosseum Rome',
        'Venice Canals',
        'Florence Cathedral',
        'Leaning Tower of Pisa'
      ]
    },
    {
      id: 9,
      country: 'Germany',
      category: 'europe',
      image: germanyImage,
      description: "Visit Germany's castles, cities, and festivals. Schengen visa support included in our package.",
      places: [
        'Brandenburg Gate',
        'Neuschwanstein Castle',
        'Black Forest',
        'Munich Oktoberfest'
      ]
    },
    {
      id: 10,
      country: 'Spain',
      category: 'europe',
      image: spainImage,
      description: "Enjoy Spain's beaches, culture, and cuisine. Our package helps you get your Schengen visa easily.",
      places: [
        'Sagrada Familia',
        'Alhambra Palace',
        'Plaza España',
        'Park Güell'
      ]
    },
    {
      id: 11,
      country: 'Turkey',
      category: 'europe',
      image: turkeyImage,
      description: 'Visit Istanbul and beyond with our Turkey visa package. Fast processing and expert support.',
      places: [
        'Blue Mosque',
        'Hagia Sophia',
        'Cappadocia',
        'Pamukkale'
      ]
    }
  ];

  const handlePrevClick = (array, currentIndex, setIndex) => {
    const step = isMobile ? 1 : 2;
    setIndex(currentIndex === 0 ? Math.max(array.length - step, 0) : currentIndex - step);
  };

  const handleNextClick = (array, currentIndex, setIndex) => {
    const step = isMobile ? 1 : 2;
    setIndex(currentIndex >= array.length - step ? 0 : currentIndex + step);
  };

  const visaCountries = {
    asia: visaPackages.filter(pkg => pkg.category === 'asia'),
    europe: visaPackages.filter(pkg => pkg.category === 'europe'),
    middleEast: visaPackages.filter(pkg => pkg.category === 'middle-east'),
  };

  return (
    <section id="visit-visa" className="visit-visa">
      <div className="container">
        <div className="section-header">
          <h2>
           
            International Visit Visa Services
          </h2>
          <p className="section-description">
            Expert visa processing with guaranteed documentation support and timely approvals for your international travel.
          </p>
        </div>
        <div className="category-tabs">
          <button 
            className={`tab-button ${activeTab === 'requirements' ? 'active' : ''}`}
            onClick={() => { setActiveTab('requirements'); setAsiaIndex(0); setEuropeIndex(0); setMiddleEastIndex(0); }}
          >
            Requirements
          </button>
          <button 
            className={`tab-button ${activeTab === 'countries' ? 'active' : ''}`}
            onClick={() => { setActiveTab('countries'); setAsiaIndex(0); setEuropeIndex(0); setMiddleEastIndex(0); }}
          >
            Countries
          </button>
        </div>

        {activeTab === 'requirements' ? (
          <div className="requirements-section">
            <h2 className="requirements-title">📑 General Requirements for Visit Visa Application</h2>
            <div className="requirements-grid">
              <div className="requirement-card">
                <h3><FontAwesomeIcon icon={faPassport} /> Valid Passport</h3>
                <ul>
                  <li>Must be valid for at least 6 months from the date of travel</li>
                  <li>At least 2 blank pages</li>
                  <li>Good physical condition without damage</li>
                  <li>Previous passport if applicable</li>
                </ul>
              </div>

              <div className="requirement-card">
                <h3><FontAwesomeIcon icon={faImage} /> Passport-Size Photos</h3>
                <ul>
                  <li>Recent photo with white background</li>
                  <li>As per embassy specifications (usually 35mm x 45mm)</li>
                  <li>No glasses or head covering</li>
                  <li>Neutral facial expression</li>
                </ul>
              </div>

              <div className="requirement-card">
                <h3><FontAwesomeIcon icon={faFileAlt} /> Application & Itinerary</h3>
                <ul>
                  <li>Completed visa application form (manual/online)</li>
                  <li>Round-trip flight reservation</li>
                  <li>Day-by-day travel plan</li>
                  <li>Hotel bookings or invitation letter</li>
                </ul>
              </div>

              <div className="requirement-card">
                <h3><FontAwesomeIcon icon={faMoneyCheck} /> Financial Documents</h3>
                <ul>
                  <li>Last 3-6 months bank statements</li>
                  <li>Salary slips or fixed deposit receipts</li>
                  <li>Proof of sufficient funds</li>
                  <li>Visa fee payment receipt</li>
                </ul>
              </div>

              <div className="requirement-card">
                <h3><FontAwesomeIcon icon={faBriefcase} /> Employment Documents</h3>
                <ul>
                  <li>No Objection Certificate (NOC) from employer</li>
                  <li>Leave approval letter</li>
                  <li>Business registration (if applicable)</li>
                  <li>Employment contract</li>
                </ul>
              </div>

              <div className="requirement-card">
                <h3><FontAwesomeIcon icon={faShieldAlt} /> Additional Requirements</h3>
                <ul>
                  <li>Travel insurance coverage</li>
                  <li>Cover letter explaining trip purpose</li>
                  <li>Marriage certificate (if applicable)</li>
                  <li>Birth certificate (for children)</li>
                </ul>
              </div>
            </div>

            <div className="requirements-notice">
              <div className="notice-content">
                <h3><FontAwesomeIcon icon={faExclamationCircle} /> Important Notes</h3>
                <ul>
                  <li>Requirements may vary by country and visa type</li>
                  <li>All documents must be in English or officially translated</li>
                  <li>Processing time varies by destination</li>
                  <li>Additional documents may be requested</li>
                </ul>
              </div>
            </div>

            <div className="requirements-footer">
              <p>For specific requirements based on your destination and visa type, please contact our visa experts.</p>
              <button 
                className="contact-btn"
                onClick={() => {
                  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <FontAwesomeIcon icon={faPhoneAlt} />
                Contact for Details
              </button>
            </div>
          </div>
        ) : (
          <div className="countries-section">
            <div className="region-container">
              <h3>🌏 Asian Countries</h3>
              <div className="carousel-container">
                <button 
                  className="nav-button prev" 
                  onClick={() => handlePrevClick(visaCountries.asia, asiaIndex, setAsiaIndex)}
                  aria-label="Previous countries"
                >
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>

                <div className="country-grid">
                  {visaCountries.asia
                    .slice(asiaIndex, asiaIndex + (isMobile ? 1 : 2))
                    .map((country, index) => (
                      <CountryCard key={asiaIndex + index} country={country} />
                    ))}
                </div>

                <button 
                  className="nav-button next" 
                  onClick={() => handleNextClick(visaCountries.asia, asiaIndex, setAsiaIndex)}
                  aria-label="Next countries"
                >
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </div>

              <div className="carousel-dots">
                {Array.from({ 
                  length: Math.ceil(visaCountries.asia.length / (isMobile ? 1 : 2)) 
                }).map((_, idx) => (
                  <button
                    key={idx}
                    className={`dot ${idx === Math.floor(asiaIndex / (isMobile ? 1 : 2)) ? 'active' : ''}`}
                    onClick={() => setAsiaIndex(idx * (isMobile ? 1 : 2))}
                    aria-label={`Go to country set ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="region-container">
              <h3>🏰 European Countries</h3>
              <div className="carousel-container">
                <button 
                  className="nav-button prev" 
                  onClick={() => handlePrevClick(visaCountries.europe, europeIndex, setEuropeIndex)}
                  aria-label="Previous countries"
                >
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>

                <div className="country-grid">
                  {visaCountries.europe
                    .slice(europeIndex, europeIndex + (isMobile ? 1 : 2))
                    .map((country, index) => (
                      <CountryCard key={europeIndex + index} country={country} />
                    ))}
                </div>

                <button 
                  className="nav-button next" 
                  onClick={() => handleNextClick(visaCountries.europe, europeIndex, setEuropeIndex)}
                  aria-label="Next countries"
                >
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </div>

              <div className="carousel-dots">
                {Array.from({ 
                  length: Math.ceil(visaCountries.europe.length / (isMobile ? 1 : 2)) 
                }).map((_, idx) => (
                  <button
                    key={idx}
                    className={`dot ${idx === Math.floor(europeIndex / (isMobile ? 1 : 2)) ? 'active' : ''}`}
                    onClick={() => setEuropeIndex(idx * (isMobile ? 1 : 2))}
                    aria-label={`Go to country set ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="region-container">
              <h3>🕌 Middle East</h3>
              <div className="carousel-container">
                <button 
                  className="nav-button prev" 
                  onClick={() => handlePrevClick(visaCountries.middleEast, middleEastIndex, setMiddleEastIndex)}
                  aria-label="Previous countries"
                >
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>

                <div className="country-grid">
                  {visaCountries.middleEast
                    .slice(middleEastIndex, middleEastIndex + (isMobile ? 1 : 2))
                    .map((country, index) => (
                      <CountryCard key={middleEastIndex + index} country={country} />
                    ))}
                </div>

                <button 
                  className="nav-button next" 
                  onClick={() => handleNextClick(visaCountries.middleEast, middleEastIndex, setMiddleEastIndex)}
                  aria-label="Next countries"
                >
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </div>

              <div className="carousel-dots">
                {Array.from({ 
                  length: Math.ceil(visaCountries.middleEast.length / (isMobile ? 1 : 2)) 
                }).map((_, idx) => (
                  <button
                    key={idx}
                    className={`dot ${idx === Math.floor(middleEastIndex / (isMobile ? 1 : 2)) ? 'active' : ''}`}
                    onClick={() => setMiddleEastIndex(idx * (isMobile ? 1 : 2))}
                    aria-label={`Go to country set ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default VisitVisa;