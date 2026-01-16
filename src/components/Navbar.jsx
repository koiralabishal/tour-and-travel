import React, { useState, useEffect, useRef } from 'react';
import '../styles/style.css';
import logo from '../assets/Logo_14.png';
import { FaChevronDown, FaGlobe, FaSuitcase, FaInfoCircle, FaPhone } from 'react-icons/fa';

const Navbar = ({ onMobileMenuToggle }) => {
    const [activeLink, setActiveLink] = useState('home');
    const [isDropdownOpen, setIsDropdownOpen] = useState({
        destinations: false,
        services: false,
        about: false
    });
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [logoExpanded, setLogoExpanded] = useState(false);
    const logoRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            const heroSection = document.getElementById('home');
            const aboutSection = document.getElementById('about');
            
            if (heroSection && aboutSection) {
                const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
                const aboutTop = aboutSection.offsetTop;
                
                // Set scrolled state based on position relative to sections
                if (scrollPosition >= aboutTop - 100) {
                    setIsScrolled(true);
                } else if (scrollPosition <= heroBottom - 100) {
                    setIsScrolled(false);
                }
            }

            // Update active section
            const sections = document.querySelectorAll('section[id]');
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    setActiveLink(sectionId);
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (logoExpanded && window.innerWidth <= 366) {
            const handleClickOutside = (event) => {
                if (logoRef.current && !logoRef.current.contains(event.target)) {
                    setLogoExpanded(false);
                }
            };
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [logoExpanded]);

    const handleClick = (e, link) => {
        e.preventDefault();
        const element = document.getElementById(link);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveLink(link);
            closeMobileMenu();
        }
    };

    const handleLogoClick = (e) => {
        if (window.innerWidth <= 366) {
            setLogoExpanded(true);
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setActiveLink('home');
            closeMobileMenu();
        }
    };

    const toggleDropdown = (dropdown, e) => {
        e.stopPropagation();
        setIsDropdownOpen(prev => ({
            destinations: false,
            services: false,
            about: false,
            [dropdown]: !prev[dropdown]
        }));
    };

    const toggleMobileMenu = () => {
        const newState = !isMobileMenuOpen;
        setIsMobileMenuOpen(newState);
        document.body.style.overflow = newState ? 'hidden' : '';
        // Notify parent component about mobile menu state change
        if (onMobileMenuToggle) {
            onMobileMenuToggle(newState);
        }
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
        setIsDropdownOpen({
            destinations: false,
            services: false,
            about: false
        });
        document.body.style.overflow = '';
        // Notify parent component about mobile menu state change
        if (onMobileMenuToggle) {
            onMobileMenuToggle(false);
        }
    };

    // Remove the click outside handler
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 1128) {
                closeMobileMenu();
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Hamburger menu is hidden when logo is expanded on screens <= 348px
    const isVerySmallScreen = typeof window !== 'undefined' && window.innerWidth <= 366;

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'mobile-menu-open active' : ''}`}>
            <div className="nav-container">
                <div ref={logoRef} className={`logo${logoExpanded ? ' expanded' : ''}`} onClick={handleLogoClick}>
                    <img src={logo} alt="Twins Brother Tours and Travels Pvt. Ltd." />
                    <div className="logo-text">
                        <span className="logo-text-main">Twins Brother</span>
                        <hr className="logo-divider" />
                        <span className="logo-text-sub">Tours & Travels Pvt. Ltd.</span>
                    </div>
                </div>

                {/* Hamburger menu is hidden when logo is expanded on screens <= 348px, visible otherwise */}
                {(!isVerySmallScreen || (isVerySmallScreen && !logoExpanded)) && (
                  <div className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                )}

                <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                    <a 
                        href="#home" 
                        className={`nav-link ${activeLink === 'home' ? 'active' : ''}`} 
                        onClick={(e) => handleClick(e, 'home')}
                    >
                        Home
                    </a>

                    <div className="dropdown">
                        <button 
                            className={`dropdown-toggle ${activeLink === 'about' ? 'active' : ''}`}
                            onClick={(e) => toggleDropdown('about', e)}
                        >
                            <FaInfoCircle className="nav-icon" />
                            About Us 
                            <FaChevronDown className={`chevron ${isDropdownOpen.about ? 'rotate' : ''}`} />
                        </button>
                        <div className={`dropdown-menu ${isDropdownOpen.about ? 'show' : ''}`}>
                            <a href="#about" onClick={(e) => handleClick(e, 'about')}>Our Story</a>
                            <a href="#partnerships" onClick={(e) => handleClick(e, 'partnerships')}>Partnerships</a>
                            <a href="#certifications" onClick={(e) => handleClick(e, 'certifications')}>Certifications</a>
                        </div>
                    </div>

                    <div className="dropdown">
                        <button 
                            className={`dropdown-toggle ${activeLink === 'destinations' ? 'active' : ''}`}
                            onClick={(e) => toggleDropdown('destinations', e)}
                        >
                            <FaGlobe className="nav-icon" />
                            Destinations 
                            <FaChevronDown className={`chevron ${isDropdownOpen.destinations ? 'rotate' : ''}`} />
                        </button>
                        <div className={`dropdown-menu ${isDropdownOpen.destinations ? 'show' : ''}`}>
                            <a href="#destinations" onClick={(e) => {
                                e.preventDefault();
                                const destinationsSection = document.getElementById('destinations');
                                if (destinationsSection) {
                                    destinationsSection.scrollIntoView({ behavior: 'smooth' });
                                    // Find and click the "All" tab
                                    const allTab = destinationsSection.querySelector('[data-tab="all"]');
                                    if (allTab) allTab.click();
                                }
                                closeMobileMenu();
                            }}>All Destinations</a>
                            <a href="#destinations" onClick={(e) => {
                                e.preventDefault();
                                const destinationsSection = document.getElementById('destinations');
                                if (destinationsSection) {
                                    destinationsSection.scrollIntoView({ behavior: 'smooth' });
                                    // Find and click the "domestic" tab
                                    const domesticTab = destinationsSection.querySelector('[data-tab="domestic"]');
                                    if (domesticTab) domesticTab.click();
                                }
                                closeMobileMenu();
                            }}>Domestic Tours</a>
                            <a href="#destinations" onClick={(e) => {
                                e.preventDefault();
                                const destinationsSection = document.getElementById('destinations');
                                if (destinationsSection) {
                                    destinationsSection.scrollIntoView({ behavior: 'smooth' });
                                    // Find and click the "international" tab
                                    const internationalTab = destinationsSection.querySelector('[data-tab="international"]');
                                    if (internationalTab) internationalTab.click();
                                }
                                closeMobileMenu();
                            }}>International Tours</a>
                        </div>
                    </div>

                    <div className="dropdown">
                        <button 
                            className={`dropdown-toggle ${activeLink === 'services' ? 'active' : ''}`}
                            onClick={(e) => toggleDropdown('services', e)}
                        >
                            <FaSuitcase className="nav-icon" />
                            Services 
                            <FaChevronDown className={`chevron ${isDropdownOpen.services ? 'rotate' : ''}`} />
                        </button>
                        <div className={`dropdown-menu ${isDropdownOpen.services ? 'show' : ''}`}>
                            <a href="#packages" onClick={(e) => handleClick(e, 'packages')}>Tour Packages</a>
                            <a href="#visit-visa" onClick={(e) => handleClick(e, 'visit-visa')}>Visit Visa</a>
                        </div>
                    </div>

                    <a 
                        href="#testimonials" 
                        className={`nav-link ${activeLink === 'testimonials' ? 'active' : ''}`} 
                        onClick={(e) => handleClick(e, 'testimonials')}
                    >
                        Testimonials
                    </a>

                    <a 
                        href="#contact" 
                        className={`nav-link ${activeLink === 'contact' ? 'active' : ''}`} 
                        onClick={(e) => handleClick(e, 'contact')}
                    >
                        <FaPhone className="nav-icon" />
                        Contact Us
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar; 