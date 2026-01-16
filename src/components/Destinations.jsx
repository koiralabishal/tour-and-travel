import React, { useState, useEffect } from 'react';
import '../styles/destinations.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronLeft, 
  faChevronRight, 
  faStar, 
  faCheckCircle, 
  faLandmark, 
  faPhoneAlt, 
  faArrowRight,
  faChevronDown,
  faChevronUp
} from '@fortawesome/free-solid-svg-icons';

// Import National Destination Images
import mardiHimalImg from '../assets/mardi-himal-trek.jpggTW.jpg';
import raraLakeImg from '../assets/Rara lake Jeep tour.jpg';
import gosaikundaImg from '../assets/gosaikund.jpg';
import bardiyaImg from '../assets/bardiya1.jpg';
import langtangImg from '../assets/langtang.jpg';
import upperMustangImg from '../assets/umustang.jpg';

// Import International Destination Images
import dubaiImg from '../assets/tallest-building-in-dubai-1.jpg';
import singaporeImg from '../assets/singapore.jpeg';
import thailandImg from '../assets/bangkok-temple-dawn-thailand.jpg';
import hongkongImg from '../assets/hongkong_disneyland.jpg';
import maldivesImg from '../assets/maldives.jpeg';

const DestinationModal = ({ destination, isOpen, onClose }) => {
  if (!destination) return null;

  return (
    <div className="destination-modal">
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-header">
          <img src={destination.image} alt={destination.title} />
          <h2>{destination.title}</h2>
        </div>
        <div className="modal-body">
          <div className="modal-section">
            <h3>Overview</h3>
            <p>{destination.description}</p>
          </div>
          <div className="modal-section">
            <h3>Why This Destination Is Popular</h3>
            <div className="popularity-points">
              {destination.whyPopular.map((point, index) => (
                <div key={index} className="popularity-point">
                  <FontAwesomeIcon icon={faCheckCircle} />
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="modal-section">
            <h3>Must-Visit Attractions</h3>
            <div className="attractions-grid">
              {destination.attractions.map((attraction, index) => (
                <div key={index} className="attraction-item">
                  <FontAwesomeIcon icon={faLandmark} />
                  <h4>{attraction.name}</h4>
                  <p>{attraction.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="modal-section">
            <h3>Ready to Explore {destination.title}?</h3>
            <p>Contact our travel experts to plan your perfect trip. We'll help you create a customized itinerary that matches your preferences and requirements.</p>
            <div className="modal-actions">
              <button 
                className="contact-btn"
                onClick={() => {
                  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                  onClose();
                }}
              >
                <FontAwesomeIcon icon={faPhoneAlt} />
                Contact Us Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Destinations = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const destinations = [
    // International Destinations
    {
      image: dubaiImg,
      title: "Dubai, UAE",
      description: "Experience luxury and modernity in the heart of the desert. Visit the world's tallest building, shop in grand malls, and enjoy desert adventures.",
      rating: "4.9/5",
      category: "international",
      featured: true,
      whyPopular: [
        "Home to the world's tallest building - Burj Khalifa",
        "Luxurious shopping experience in mega malls",
        "Thrilling desert safari adventures",
        "Stunning architectural marvels",
        "Perfect blend of tradition and modernity"
      ],
      attractions: [
        {
          name: "Burj Khalifa",
          description: "World's tallest building offering breathtaking views"
        },
        {
          name: "Dubai Mall",
          description: "One of the largest shopping centers with endless entertainment"
        },
        {
          name: "Palm Jumeirah",
          description: "Iconic man-made island with luxury resorts"
        },
        {
          name: "Desert Safari",
          description: "Thrilling desert adventures and cultural experiences"
        }
      ]
    },
    {
      image: singaporeImg,
      title: "Singapore",
      description: "Discover the perfect blend of nature and urban life. From Marina Bay Sands to Gardens by the Bay, experience Asia's most modern city.",
      rating: "4.8/5",
      category: "international",
      featured: true,
      whyPopular: [
        "Clean, safe, and highly organized city-state",
        "World-class attractions and entertainment",
        "Amazing food scene with diverse cuisines",
        "Perfect blend of nature and modernity",
        "Excellent public transportation system"
      ],
      attractions: [
        {
          name: "Gardens by the Bay",
          description: "Futuristic nature park with Supertree Grove"
        },
        {
          name: "Marina Bay Sands",
          description: "Iconic hotel with infinity pool and observation deck"
        },
        {
          name: "Sentosa Island",
          description: "Entertainment island with beaches and attractions"
        },
        {
          name: "Singapore Zoo",
          description: "World-renowned zoo with unique wildlife experiences"
        }
      ]
    },
    {
      image: thailandImg,
      title: "Thailand",
      description: "Explore ancient temples, pristine beaches, and vibrant street life. Experience the warmth of Thai hospitality and rich cultural heritage.",
      rating: "4.8/5",
      category: "international",
      featured: true,
      whyPopular: [
        "Rich cultural heritage and ancient temples",
        "World-famous street food scene",
        "Beautiful tropical beaches",
        "Friendly locals and warm hospitality",
        "Affordable luxury experiences"
      ],
      attractions: [
        {
          name: "Grand Palace",
          description: "Historic royal palace complex with stunning architecture"
        },
        {
          name: "Phi Phi Islands",
          description: "Tropical paradise with crystal-clear waters"
        },
        {
          name: "Wat Arun",
          description: "Iconic temple on the Chao Phraya River"
        },
        {
          name: "Khao San Road",
          description: "Famous street with vibrant nightlife and culture"
        }
      ]
    },
    {
      image: hongkongImg,
      title: "Hong Kong",
      description: "Where East meets West. Experience stunning skylines, traditional markets, and world-class entertainment.",
      rating: "4.7/5",
      category: "international",
      featured: true,
      whyPopular: [
        "Iconic skyline and harbor views",
        "Diverse food scene from street food to Michelin-starred restaurants",
        "Efficient public transportation",
        "Shopping paradise",
        "Rich blend of Eastern and Western culture"
      ],
      attractions: [
        {
          name: "Victoria Peak",
          description: "Stunning views of the city skyline and harbor"
        },
        {
          name: "Tsim Sha Tsui",
          description: "Shopping district with cultural attractions"
        },
        {
          name: "Hong Kong Disneyland",
          description: "Magical theme park for all ages"
        },
        {
          name: "Temple Street Night Market",
          description: "Vibrant market with local culture and cuisine"
        }
      ]
    },
    {
      image: maldivesImg,
      title: "Maldives",
      description: "Relax in overwater villas, swim in crystal-clear waters, and discover vibrant marine life in this tropical paradise.",
      rating: "4.9/5",
      category: "international",
      featured: true,
      whyPopular: [
        "Luxury overwater villas",
        "Crystal clear turquoise waters",
        "World-class diving and snorkeling",
        "Private island resorts",
        "Stunning beaches and sunsets"
      ],
      attractions: [
        {
          name: "Male Atoll",
          description: "Capital island with cultural attractions"
        },
        {
          name: "Underwater Restaurant",
          description: "Unique dining experience beneath the ocean"
        },
        {
          name: "Coral Reefs",
          description: "Vibrant marine life and coral gardens"
        },
        {
          name: "Water Sports",
          description: "Various activities from jet skiing to parasailing"
        }
      ]
    },
    // Domestic Destinations
    {
      image: mardiHimalImg,
      title: "Mardi Himal Trek",
      description: "A short but spectacular trek offering stunning views of Annapurna, Machhapuchhre (Fishtail), and Hiunchuli peaks.",
      rating: "4.8/5",
      category: "domestic",
      featured: true,
      whyPopular: [
        "Perfect short trek with amazing views",
        "Less crowded than other treks",
        "Suitable for beginners",
        "Rich biodiversity and flora",
        "Traditional tea house experience"
      ],
      attractions: [
        {
          name: "High Camp",
          description: "Panoramic views of the Annapurna range"
        },
        {
          name: "Forest Camp",
          description: "Beautiful rhododendron forests"
        },
        {
          name: "Local Villages",
          description: "Experience authentic mountain culture"
        },
        {
          name: "Sunrise View",
          description: "Spectacular morning views of the Himalayas"
        }
      ]
    },
    {
      image: raraLakeImg,
      title: "Rara Lake",
      description: "Nepal's largest lake surrounded by snow-capped peaks, pristine forests, and untouched wilderness.",
      rating: "4.9/5",
      category: "domestic",
      featured: true,
      whyPopular: [
        "Largest and deepest lake in Nepal",
        "Pristine natural beauty",
        "Rich wildlife diversity",
        "Off-the-beaten-path destination",
        "Unique cultural experience"
      ],
      attractions: [
        {
          name: "Rara National Park",
          description: "Home to diverse flora and fauna"
        },
        {
          name: "Murma Top",
          description: "Viewpoint offering panoramic vistas"
        },
        {
          name: "Local Villages",
          description: "Experience authentic Magar culture"
        },
        {
          name: "Boating",
          description: "Peaceful boat rides on the crystal-clear lake"
        }
      ]
    },
    {
      image: gosaikundaImg,
      title: "Gosaikunda",
      description: "Sacred alpine lakes at 4,380m, offering stunning trek through rhododendron forests and Langtang Himalayan views.",
      rating: "4.7/5",
      category: "domestic",
      featured: true,
      whyPopolar: [
        "Sacred Hindu pilgrimage site",
        "Beautiful alpine lakes",
        "Rich cultural heritage",
        "Stunning mountain views",
        "Diverse flora and fauna"
      ],
      attractions: [
        {
          name: "Gosaikunda Lake",
          description: "Sacred high-altitude lake with religious significance"
        },
        {
          name: "Lauribina Pass",
          description: "Challenging pass with rewarding views"
        },
        {
          name: "Rhododendron Forests",
          description: "Beautiful spring blooms and diverse vegetation"
        },
        {
          name: "Langtang Views",
          description: "Panoramic views of the Langtang range"
        }
      ]
    },
    {
      image: bardiyaImg,
      title: "Bardiya National Park",
      description: "Pristine wilderness home to Bengal tigers, wild elephants, and one-horned rhinoceros.",
      rating: "4.8/5",
      category: "domestic",
      featured: true,
      whyPopular: [
        "Best place for tiger sighting in Nepal",
        "Less crowded than Chitwan",
        "Pristine wilderness",
        "Rich wildlife diversity",
        "Authentic jungle experience"
      ],
      attractions: [
        {
          name: "Jungle Safari",
          description: "Explore wildlife in their natural habitat"
        },
        {
          name: "Tharu Village",
          description: "Experience indigenous Tharu culture"
        },
        {
          name: "Karnali River",
          description: "River activities and dolphin watching"
        },
        {
          name: "Bird Watching",
          description: "Over 400 species of birds"
        }
      ]
    },
    {
      image: langtangImg,
      title: "Langtang Valley",
      description: "Beautiful valley trek through traditional villages, forests, and stunning mountain landscapes.",
      rating: "4.8/5",
      category: "domestic",
      featured: true,
      whyPopular: [
        "Easily accessible from Kathmandu",
        "Rich Tamang culture",
        "Diverse landscapes",
        "Less crowded than Everest/Annapurna",
        "Beautiful mountain views"
      ],
      attractions: [
        {
          name: "Kyanjin Gompa",
          description: "Ancient monastery with mountain backdrop"
        },
        {
          name: "Tserko Ri",
          description: "Panoramic viewpoint at 5,000m"
        },
        {
          name: "Langtang Village",
          description: "Traditional Tamang settlement"
        },
        {
          name: "Cheese Factory",
          description: "Local yak cheese production"
        }
      ]
    },
    {
      image: upperMustangImg,
      title: "Upper Mustang",
      description: "The former Kingdom of Lo, featuring dramatic landscapes, ancient monasteries, and Tibetan culture.",
      rating: "4.9/5",
      category: "domestic",
      featured: true,
      whyPopular: [
        "Ancient Tibetan Buddhist culture",
        "Dramatic desert landscapes",
        "Ancient cave monasteries",
        "Rich historical heritage",
        "Unique trans-Himalayan terrain"
      ],
      attractions: [
        {
          name: "Lo Manthang",
          description: "Ancient walled capital city"
        },
        {
          name: "Cave Monasteries",
          description: "Ancient Buddhist meditation caves"
        },
        {
          name: "Chhoser Caves",
          description: "5-story cave complex"
        },
        {
          name: "Lomanthang Palace",
          description: "Former royal palace of Mustang"
        }
      ]
    }
  ];

  const filteredDestinations = activeTab === 'all' 
    ? destinations 
    : destinations.filter(dest => dest.category === activeTab);

  const handlePrevClick = () => {
    setCurrentIndex((prevIndex) => {
      const step = isMobile ? 1 : 2;
      return prevIndex === 0 ? Math.max(filteredDestinations.length - step, 0) : prevIndex - step;
    });
  };

  const handleNextClick = () => {
    setCurrentIndex((prevIndex) => {
      const step = isMobile ? 1 : 2;
      return prevIndex >= filteredDestinations.length - step ? 0 : prevIndex + step;
    });
  };

  return (
    <section id="destinations" className="destinations">
      <div className="container">
        <h2>Popular Destinations</h2>
        <p className="section-intro">
          Discover breathtaking destinations both in Nepal and around the world. From towering Himalayan peaks 
          to modern city skylines, each location offers unique experiences and unforgettable memories.
        </p>
        
        <div className="destination-tabs">
          <button
            data-tab="all"
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => { setActiveTab('all'); setCurrentIndex(0); }}
          >
            <span>All Destinations</span>
          </button>
          <button
            data-tab="domestic"
            className={`tab-btn ${activeTab === 'domestic' ? 'active' : ''}`}
            onClick={() => { setActiveTab('domestic'); setCurrentIndex(0); }}
          >
            <span>Domestic Tours</span>
          </button>
          <button
            data-tab="international"
            className={`tab-btn ${activeTab === 'international' ? 'active' : ''}`}
            onClick={() => { setActiveTab('international'); setCurrentIndex(0); }}
          >
            <span>International Tours</span>
          </button>
        </div>

        <div className="destination-carousel">
          <button 
            className="nav-button prev" 
            onClick={handlePrevClick}
            aria-label="Previous destinations"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>

          <div className="destinations-grid">
            {filteredDestinations
              .slice(currentIndex, currentIndex + (isMobile ? 1 : 2))
              .map((destination) => (
                <div key={destination.title} className="destination-card">
                  <div className="destination-image-wrapper">
                    <img 
                      src={destination.image} 
                      alt={destination.title} 
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Available';
                      }}
                    />
                    <div className="destination-overlay"></div>
                    {destination.featured && (
                      <div className="featured-badge">
                        <FontAwesomeIcon icon={faStar} /> Featured
                      </div>
                    )}
                  </div>
                  <div className="destination-content">
                    <h3>{destination.title}</h3>
                    <div className="destination-meta">
                      <span><FontAwesomeIcon icon={faStar} /> {destination.rating}</span>
                    </div>
                    <p className="destination-description">{destination.description}</p>
                    <div className="destination-footer">
                      <button 
                        className="explore-btn"
                        onClick={() => setSelectedDestination(destination)}
                      >
                        Explore
                        <FontAwesomeIcon icon={faArrowRight} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>

          <button 
            className="nav-button next" 
            onClick={handleNextClick}
            aria-label="Next destinations"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>

        <div className="carousel-dots">
          {Array.from({ 
            length: Math.ceil(filteredDestinations.length / (isMobile ? 1 : 2)) 
          }).map((_, idx) => (
            <button
              key={idx}
              className={`dot ${idx === Math.floor(currentIndex / (isMobile ? 1 : 2)) ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx * (isMobile ? 1 : 2))}
              aria-label={`Go to destination set ${idx + 1}`}
            />
          ))}
        </div>
      </div>
      
      <DestinationModal 
        destination={selectedDestination}
        isOpen={selectedDestination !== null}
        onClose={() => setSelectedDestination(null)}
      />
    </section>
  );
};

export default Destinations; 