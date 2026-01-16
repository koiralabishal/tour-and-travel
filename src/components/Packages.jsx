import React, { useState, useEffect } from 'react';
import '../styles/packages.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faStar, 
  faCheckCircle, 
  faCheck, 
  faInfoCircle, 
  faPhoneAlt, 
  faMapMarkerAlt, 
  faCalendar, 
  faArrowRight,
  faMountain,
  faGlobe,
  faListCheck,
  faSlidersH,
  faArrowLeft
} from '@fortawesome/free-solid-svg-icons';
import everestImage from '../assets/Nepal-Mount-Everest-High-Definition-Wallpaper-88481.jpg';
import dubaiImage from '../assets/tallest-building-in-dubai-1.jpg';
import singaporeImage from '../assets/singapore-marina-bay.jpg';
import thailandImage from '../assets/bangkok-temple-dawn-thailand.jpg';
import hongkongImage from '../assets/hongkong-china.jpg';
import maldivesImage from '../assets/maldives.jpeg';
import kathmandudurbarImage from '../assets/kathmandu-durbar.jpeg';
import patandurbarImage from '../assets/patan-durbar.jpg';
import bhaktapurdurbarImage from '../assets/bhanktaput-durbar.jpg';
import pashupatinathImage from '../assets/pashupatinath.jpeg';
import swayambhunathImage from '../assets/Swayambhunath.jpg';
import boudhaNathImage from '../assets/bodhnath-stupa.jpg';
import lumbiniImage from '../assets/Lumbini.jpg';
import chitwanImage from '../assets/chitwan-jungle-safari.jpg';
import pokharaImage from '../assets/Nepal-Pokhara-Wooden-boats-on-Phewa-Lake.jpg';
import langtangImage from '../assets/langtang.jpg';
import gosaikundaImage from '../assets/gosaikund.jpg';
import mardiImage from '../assets/mardi-himal-trek.jpggTW.jpg';
import mustangImage from '../assets/umustang.jpg';
import bardiyaImage from '../assets/bardiya1.jpg';
import raraImage from '../assets/Rara lake Jeep tour.jpg';
import parisImage from '../assets/France-paris-burj-khalifa.jpg';
import berlinImage from '../assets/germany-berlin.jpg';
import romeImage from '../assets/italy-rome-things-to-do-guide.png';
import barcelonaImage from '../assets/temple-barcelona-spain.png';
import malaysiaImage from '../assets/malaysia.png';
import turkeyImage from '../assets/turkey.jpg';

const PackageModal = ({ tourPackage, onClose }) => {
  if (!tourPackage) return null;

  return (
    <div className="package-modal">
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-header">
          <h2>{tourPackage.title}</h2>
          {/* <div className="package-rating">
            <span className="stars">
              {'★'.repeat(Math.floor(tourPackage.rating))}
              {'☆'.repeat(5 - Math.floor(tourPackage.rating))}
            </span>
            <span className="rating-number">{tourPackage.rating}/5</span>
          </div> */}
          {/* <div className="package-meta">
            <span><i className="fas fa-mountain"></i> {tourPackage.difficulty}</span>
            <span><i className="fas fa-calendar"></i> Best Season: {tourPackage.season}</span>
            <span><i className="fas fa-globe"></i> {tourPackage.category === 'international' ? 'International' : 'Domestic'}</span>
          </div> */}
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h3><FontAwesomeIcon icon={faStar} /> Package Highlights</h3>
            <div className="highlights-grid">
              {tourPackage.highlights.map((highlight, index) => (
                <div key={index} className="highlight-item">
                  <FontAwesomeIcon icon={faCheckCircle} />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h3><FontAwesomeIcon icon={faListCheck} /> What's Included</h3>
            <div className="included-grid">
              {tourPackage.included.map((item, index) => (
                <div key={index} className="included-item">
                  <FontAwesomeIcon icon={faCheck} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h3><FontAwesomeIcon icon={faInfoCircle} /> Additional Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <h4>Customizable Duration</h4>
                <p>Flexible trip duration based on your schedule and preferences</p>
              </div>
              <div className="info-item">
                <h4>Transportation</h4>
                <p>All internal transfers with comfortable vehicles</p>
              </div>
              <div className="info-item">
                <h4>Guide Services</h4>
                <p>Professional English-speaking guides throughout the tour</p>
              </div>
              <div className="info-item">
                <h4>Group Size</h4>
                <p>Small groups to ensure personalized attention</p>
              </div>
            </div>
          </div>

          <div className="modal-section">
            <h3><FontAwesomeIcon icon={faPhoneAlt} /> Ready to Plan Your Adventure?</h3>
            <p>Contact our travel experts to customize this package according to your preferences. We'll help you create the perfect itinerary with your preferred duration and arrangements.</p>
            <div className="modal-actions">
              <div className="customization-note">
                <FontAwesomeIcon icon={faInfoCircle} />
                <span>Package duration and pricing will be tailored to your requirements</span>
              </div>
             
            </div>
            <div className="action-buttons">
                {/* <button 
                  className="customize-btn"
                  onClick={() => {
                    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                    onClose();
                  }}
                >
                  <i className="fas fa-sliders-h"></i>
                  Customize Package
                </button> */}
                <button 
                  className="contact-btn"
                  onClick={() => {
                    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                    onClose();
                  }}
                >
                  <FontAwesomeIcon icon={faPhoneAlt} />
                  Contact Now
                </button>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PackageCard = ({ tourPackage, onClick }) => {
  return (
    <div className="package-card">
      <div className="package-image">
        <img src={tourPackage.image} alt={tourPackage.title} />
        <div className="package-category">
          <span>{tourPackage.category === 'international' ? 'International' : 'Domestic'}</span>
        </div>
      </div>
      <div className="package-content">
        <div className="package-header">
          <h3>{tourPackage.title}</h3>
          <div className="package-rating">
            <span className="stars">
              <FontAwesomeIcon icon={faStar} />
              {tourPackage.rating}/5
            </span>
          </div>
        </div>

        <div className="package-preview-features">
          <div className="preview-feature">
            <FontAwesomeIcon icon={faMapMarkerAlt} />
            <span>{tourPackage.destination}</span>
          </div>
          <div className="preview-feature">
            <FontAwesomeIcon icon={faCalendar} />
            <span>Best Season: {tourPackage.season}</span>
          </div>
          {tourPackage.highlights.slice(0, 3).map((highlight, index) => (
            <div key={index} className="preview-feature">
              <FontAwesomeIcon icon={faCheckCircle} />
              <span>{highlight}</span>
            </div>
          ))}
        </div>

        <button className="explore-btn" onClick={onClick}>
          <span>Explore Package</span>
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </div>
    </div>
  );
};

const Packages = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const packages = [
    // International Packages
    {
      id: 1,
      title: "Everest Base Camp Trek",
      image: everestImage,
      destination: "Nepal",
      rating: 4.9,
      difficulty: "Challenging",
      season: "Mar-May, Sep-Nov",
      category: "domestic",
      highlights: [
        "Trek to Everest Base Camp (5,364m)",
        "Stunning views of Mt. Everest",
        "Experience Sherpa culture",
        "Visit ancient monasteries",
        "Stay in traditional teahouses"
      ],
      included: [
        "Airport transfers",
        "Accommodation",
        "Expert guides",
        "Permits",
        "Equipment"
      ]
    },
    {
      id: 2,
      title: "Dubai City Explorer",
      image: dubaiImage,
      destination: "UAE",
      rating: 4.8,
      difficulty: "Easy",
      season: "Oct-Apr",
      category: "international",
      highlights: [
        "Visit Burj Khalifa",
        "Desert Safari adventure",
        "Dubai Mall shopping",
        "Palm Jumeirah tour",
        "Dubai Marina cruise"
      ],
      included: [
        "Hotel stays",
        "City tours",
        "Desert safari",
        "Some meals",
        "Local guide"
      ]
    },
    {
      id: 3,
      title: "Singapore Highlights",
      image: singaporeImage,
      destination: "Singapore",
      rating: 4.7,
      difficulty: "Easy",
      season: "Year-round",
      category: "international",
      highlights: [
        "Gardens by the Bay",
        "Universal Studios",
        "Marina Bay Sands",
        "Sentosa Island",
        "Night Safari"
      ],
      included: [
        "Hotel accommodation",
        "Entry tickets",
        "Transportation",
        "Guide service"
      ]
    },
    {
      id: 4,
      title: "Thailand Discovery",
      image: thailandImage,
      destination: "Thailand",
      rating: 4.8,
      difficulty: "Easy",
      season: "Nov-Apr",
      category: "international",
      highlights: [
        "Bangkok temples",
        "Phuket beaches",
        "Thai cooking class",
        "Island hopping",
        "Night markets"
      ],
      included: [
        "Hotel stays",
        "Some meals",
        "Tours",
        "Local guide"
      ]
    },
    {
      id: 5,
      title: "Hong Kong Experience",
      image: hongkongImage,
      destination: "Hong Kong",
      rating: 4.7,
      difficulty: "Easy",
      season: "Oct-Mar",
      category: "international",
      highlights: [
        "Victoria Peak",
        "Disneyland visit",
        "Star Ferry cruise",
        "Temple Street market",
        "Lantau Island tour"
      ],
      included: [
        "Hotel stays",
        "Entry fees",
        "Transportation",
        "Guide service"
      ]
    },
    {
      id: 6,
      title: "Maldives Paradise",
      image: maldivesImage,
      destination: "Maldives",
      rating: 4.9,
      difficulty: "Easy",
      season: "Dec-Apr",
      category: "international",
      highlights: [
        "Overwater villa stay",
        "Snorkeling trips",
        "Sunset cruise",
        "Island hopping",
        "Water sports"
      ],
      included: [
        "Resort stay",
        "All meals",
        "Activities",
        "Transfers"
      ]
    },
    // Domestic Packages
    {
      id: 7,
      title: "Kathmandu Heritage Tour",
      image: kathmandudurbarImage,
      destination: "Kathmandu",
      rating: 4.7,
      difficulty: "Easy",
      season: "Year-round",
      category: "domestic",
      highlights: [
        "Kathmandu Durbar Square",
        "Ancient temples",
        "Local markets",
        "Cultural shows",
        "Art galleries"
      ],
      included: [
        "Hotel stay",
        "Transportation",
        "Guide service",
        "Entry fees"
      ]
    },
    {
      id: 8,
      title: "Pokhara Leisure Tour",
      image: pokharaImage,
      destination: "Pokhara",
      rating: 4.8,
      difficulty: "Easy",
      season: "Year-round",
      category: "domestic",
      highlights: [
        "Phewa Lake boating",
        "World Peace Stupa",
        "Davis Falls",
        "Cave exploration",
        "Mountain views"
      ],
      included: [
        "Hotel stay",
        "Activities",
        "Transportation",
        "Guide service"
      ]
    },
    {
      id: 9,
      title: "Chitwan Safari",
      image: chitwanImage,
      destination: "Chitwan",
      rating: 4.9,
      difficulty: "Easy",
      season: "Oct-Mar",
      category: "domestic",
      highlights: [
        "Jungle safari",
        "Wildlife viewing",
        "Tharu culture",
        "Canoe ride",
        "Bird watching"
      ],
      included: [
        "Resort stay",
        "All meals",
        "Activities",
        "Guide service"
      ]
    },
    {
      id: 10,
      title: "Lumbini Buddhist Circuit",
      image: lumbiniImage,
      destination: "Lumbini",
      rating: 4.7,
      difficulty: "Easy",
      season: "Year-round",
      category: "domestic",
      highlights: [
        "Maya Devi Temple",
        "Peace Park",
        "Monasteries",
        "Meditation centers",
        "Archaeological sites"
      ],
      included: [
        "Hotel stay",
        "Transportation",
        "Guide service",
        "Entry fees"
      ]
    },
    {
      id: 11,
      title: "Langtang Valley Trek",
      image: langtangImage,
      destination: "Langtang",
      rating: 4.8,
      difficulty: "Moderate",
      season: "Mar-May, Sep-Nov",
      category: "domestic",
      highlights: [
        "Mountain views",
        "Local culture",
        "Wildlife",
        "Hot springs",
        "Ancient monasteries"
      ],
      included: [
        "Tea house stays",
        "Permits",
        "Guide & porter",
        "Transportation"
      ]
    },
    {
      id: 12,
      title: "Upper Mustang Trek",
      image: mustangImage,
      destination: "Mustang",
      rating: 4.9,
      difficulty: "Challenging",
      season: "Mar-Nov",
      category: "domestic",
      highlights: [
        "Ancient kingdom",
        "Cave monasteries",
        "Desert landscape",
        "Tibetan culture",
        "Lo Manthang"
      ],
      included: [
        "Permits",
        "Accommodation",
        "Guide service",
        "Transportation"
      ]
    },
    {
      id: 13,
      title: "European Heritage Tour",
      image: parisImage,
      destination: "France",
      rating: 4.8,
      difficulty: "Easy",
      season: "Apr-Oct",
      category: "international",
      highlights: [
        "Eiffel Tower visit",
        "Louvre Museum",
        "Seine River cruise",
        "Notre-Dame Cathedral",
        "French cuisine experience"
      ],
      included: [
        "Hotel accommodation",
        "City tours",
        "Museum entries",
        "Local guide"
      ]
    },
    {
      id: 14,
      title: "German Discovery",
      image: berlinImage,
      destination: "Germany",
      rating: 4.7,
      difficulty: "Easy",
      season: "May-Sep",
      category: "international",
      highlights: [
        "Brandenburg Gate",
        "Berlin Wall",
        "Museum Island",
        "Checkpoint Charlie",
        "German beer tour"
      ],
      included: [
        "Hotel stays",
        "City tours",
        "Museum entries",
        "Local guide"
      ]
    },
    {
      id: 15,
      title: "Italian Classic Tour",
      image: romeImage,
      destination: "Italy",
      rating: 4.9,
      difficulty: "Easy",
      season: "Apr-Oct",
      category: "international",
      highlights: [
        "Colosseum",
        "Vatican City",
        "Roman Forum",
        "Trevi Fountain",
        "Italian cuisine tour"
      ],
      included: [
        "Hotel accommodation",
        "Skip-line entries",
        "City tours",
        "Expert guide"
      ]
    },
    {
      id: 16,
      title: "Spanish Splendor",
      image: barcelonaImage,
      destination: "Spain",
      rating: 4.8,
      difficulty: "Easy",
      season: "Mar-Oct",
      category: "international",
      highlights: [
        "Sagrada Familia",
        "Park Güell",
        "Gothic Quarter",
        "Las Ramblas",
        "Tapas experience"
      ],
      included: [
        "Hotel stays",
        "Monument entries",
        "Walking tours",
        "Local guide"
      ]
    },
    {
      id: 17,
      title: "Malaysian Adventure",
      image: malaysiaImage,
      destination: "Malaysia",
      rating: 4.7,
      difficulty: "Easy",
      season: "Year-round",
      category: "international",
      highlights: [
        "Petronas Towers",
        "Batu Caves",
        "KL Tower",
        "Central Market",
        "Food street tour"
      ],
      included: [
        "Hotel accommodation",
        "City tours",
        "Entry tickets",
        "Local guide"
      ]
    },
    {
      id: 18,
      title: "Turkish Delight",
      image: turkeyImage,
      destination: "Turkey",
      rating: 4.8,
      difficulty: "Easy",
      season: "Apr-Oct",
      category: "international",
      highlights: [
        "Hagia Sophia",
        "Blue Mosque",
        "Grand Bazaar",
        "Bosphorus cruise",
        "Turkish bath experience"
      ],
      included: [
        "Hotel stays",
        "City tours",
        "Entry fees",
        "Expert guide"
      ]
    },
    {
      id: 19,
      title: "Sacred Valley Tour",
      image: pashupatinathImage,
      destination: "Kathmandu",
      rating: 4.8,
      difficulty: "Easy",
      season: "Year-round",
      category: "domestic",
      highlights: [
        "Pashupatinath Temple",
        "Evening aarti",
        "Spiritual experience",
        "Cultural insights",
        "Local traditions"
      ],
      included: [
        "Transportation",
        "Guide service",
        "Entry fees",
        "Cultural program"
      ]
    },
    {
      id: 20,
      title: "Gosaikunda Trek",
      image: gosaikundaImage,
      destination: "Langtang Region",
      rating: 4.7,
      difficulty: "Moderate",
      season: "Mar-May, Sep-Nov",
      category: "domestic",
      highlights: [
        "Sacred lake visit",
        "Mountain views",
        "Alpine landscape",
        "Local culture",
        "Hindu pilgrimage sites"
      ],
      included: [
        "Tea house stays",
        "Permits",
        "Guide & porter",
        "Transportation"
      ]
    },
    {
      id: 21,
      title: "Mardi Himal Trek",
      image: mardiImage,
      destination: "Annapurna Region",
      rating: 4.8,
      difficulty: "Moderate",
      season: "Mar-May, Sep-Nov",
      category: "domestic",
      highlights: [
        "Base camp trek",
        "Stunning views",
        "Local villages",
        "Mountain culture",
        "Pristine trails"
      ],
      included: [
        "Tea house stays",
        "Permits",
        "Guide service",
        "Transportation"
      ]
    },
    {
      id: 22,
      title: "Bardiya Wildlife Tour",
      image: bardiyaImage,
      destination: "Bardiya",
      rating: 4.8,
      difficulty: "Easy",
      season: "Oct-Mar",
      category: "domestic",
      highlights: [
        "Tiger tracking",
        "Elephant safari",
        "Bird watching",
        "River activities",
        "Local culture"
      ],
      included: [
        "Resort stay",
        "All meals",
        "Safari activities",
        "Naturalist guide"
      ]
    },
    {
      id: 23,
      title: "Rara Lake Tour",
      image: raraImage,
      destination: "Mugu",
      rating: 4.9,
      difficulty: "Moderate",
      season: "Apr-Oct",
      category: "domestic",
      highlights: [
        "Largest lake in Nepal",
        "Pristine nature",
        "Mountain views",
        "Local culture",
        "Unique ecosystem"
      ],
      included: [
        "Accommodation",
        "Transportation",
        "Guide service",
        "Permits"
      ]
    }
  ];

  const filteredPackages = activeFilter === 'all'
    ? packages
    : packages.filter(pkg => pkg.category === activeFilter);

  const handlePrevClick = () => {
    setCurrentIndex((prevIndex) => {
      const step = isMobile ? 1 : 2;
      return prevIndex === 0 ? Math.max(filteredPackages.length - step, 0) : prevIndex - step;
    });
  };

  const handleNextClick = () => {
    setCurrentIndex((prevIndex) => {
      const step = isMobile ? 1 : 2;
      return prevIndex >= filteredPackages.length - step ? 0 : prevIndex + step;
    });
  };

  return (
    <section id="packages" className="packages">
      <div className="container">
        <h2>Our Tour Packages</h2>
        <p className="section-intro">
          Discover our carefully curated tour packages, designed to provide unforgettable experiences
          both in Nepal and around the world.
        </p>

        <div className="package-carousel">
          <button 
            className="nav-button prev" 
            onClick={handlePrevClick}
            aria-label="Previous packages"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
          </button>

          <div className="package-grid">
            {filteredPackages
              .slice(currentIndex, currentIndex + (isMobile ? 1 : 2))
              .map((pkg, index) => (
                <PackageCard 
                  key={currentIndex + index}
                  tourPackage={pkg}
                  onClick={() => setSelectedPackage(pkg)}
                />
              ))}
          </div>

          <button 
            className="nav-button next" 
            onClick={handleNextClick}
            aria-label="Next packages"
          >
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>

        <div className="carousel-dots">
          {Array.from({ 
            length: Math.ceil(filteredPackages.length / (isMobile ? 1 : 2)) 
          }).map((_, idx) => (
            <button
              key={idx}
              className={`dot ${idx === Math.floor(currentIndex / (isMobile ? 1 : 2)) ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx * (isMobile ? 1 : 2))}
              aria-label={`Go to package set ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {selectedPackage && (
        <PackageModal 
          tourPackage={selectedPackage} 
          onClose={() => setSelectedPackage(null)} 
        />
      )}
    </section>
  );
};

export default Packages; 