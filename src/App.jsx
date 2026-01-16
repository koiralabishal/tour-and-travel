import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import Destinations from './components/Destinations';
import Packages from './components/Packages';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Partnerships from './components/Partnerships';
import BookingNotice from './components/BookingNotice';
import Certifications from './components/Certifications';
import VisitVisa from './components/VisitVisa';
import TrialExpired from './components/TrialExpired';
import TrialTimer from './components/TrialTimer';
import TrialAdmin from './components/TrialAdmin';
import { 
  getTrialDuration, 
  getTrialEndTime,
  config
} from './config/trialConfig';
import './styles/style.css';

function App() {
  const [showBookingNotice, setShowBookingNotice] = useState(false);
  const [isTrialExpired, setIsTrialExpired] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('success');
  const [hasTrialStarted, setHasTrialStarted] = useState(true);
  const [trialDuration, setTrialDuration] = useState(getTrialDuration());
  const [trialEndTime, setTrialEndTime] = useState(getTrialEndTime());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // useEffect(() => {
  //   // Check trial status
  //   const checkTrialStatus = () => {
  //     if (!trialEndTime) return;
      
  //     const endDate = new Date(trialEndTime);
  //     const now = new Date();
  //     const timeDiff = endDate.getTime() - now.getTime();
      
  //     // Check if trial is expired and payment is not successful
  //     if (timeDiff <= 0 && paymentStatus !== 'success') {
  //       setIsTrialExpired(false);
  //     } else {
  //       setIsTrialExpired(false);
  //     }
  //   };

  //   // Initial check
  //   checkTrialStatus();

  //   // Check status every second
  //   const intervalId = setInterval(checkTrialStatus, 1000);

  //   return () => clearInterval(intervalId);
  // }, [paymentStatus, trialEndTime]);

  useEffect(() => {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    const handleHamburgerClick = () => {
      navLinks.classList.toggle('active');
      hamburger.classList.toggle('active');
    };

    const handleClickOutside = (event) => {
      if (navLinks?.classList.contains('active') && !event.target.closest('.nav-container')) {
        navLinks.classList.remove('active');
        hamburger?.classList.remove('active');
      }
    };

    if (hamburger) {
      hamburger.addEventListener('click', handleHamburgerClick);
    }
    document.addEventListener('click', handleClickOutside);

    // Cleanup
    return () => {
      if (hamburger) {
        hamburger.removeEventListener('click', handleHamburgerClick);
      }
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const handleMobileMenuToggle = (isOpen) => {
    setIsMobileMenuOpen(isOpen);
  };

  if (isTrialExpired) {
    return <TrialExpired paymentStatus={paymentStatus} setPaymentStatus={setPaymentStatus} />;
  }

  return (
    <>
      {/* <TrialAdmin /> */}
      <Navbar onMobileMenuToggle={handleMobileMenuToggle} />
      {hasTrialStarted && trialEndTime && (
        <TrialTimer 
          paymentStatus={paymentStatus} 
          trialDuration={trialDuration}
          trialEndTime={trialEndTime}
          isMobileMenuOpen={isMobileMenuOpen}
        />
      )}
      <Hero paymentStatus={paymentStatus} />
      <WhyChooseUs />
      <About />
      <Destinations />
      <Packages />
      <Testimonials />
      <Contact />
      <Partnerships />
      <Certifications />
      <VisitVisa />
      {showBookingNotice && <BookingNotice onClose={() => setShowBookingNotice(false)} />}
      <Footer />
    </>
  );
}

export default App;
