import React, { useState, useEffect } from 'react';
import { FaClock } from 'react-icons/fa';
import '../styles/trialTimer.css';

const TrialTimer = ({ paymentStatus, trialDuration, trialEndTime, isMobileMenuOpen }) => {
  const [timeLeft, setTimeLeft] = useState('--:--:--');
  const [daysLeft, setDaysLeft] = useState('--');

  // Don't render the timer if payment is successful
  if (paymentStatus === 'success') {
    return null;
  }

  useEffect(() => {
    if (!trialEndTime) {
      setTimeLeft('--:--:--');
      setDaysLeft('--');
      return;
    }

    const calculateTimeLeft = () => {
      const endDate = new Date(trialEndTime);
      const now = new Date();
      if (isNaN(endDate.getTime())) {
        // Invalid date
        setDaysLeft('--');
        return '--:--:--';
      }
      const timeDiff = endDate.getTime() - now.getTime();

      if (timeDiff <= 0) {
        setDaysLeft(0);
        return '00:00:00';
      }

      const days = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
      setDaysLeft(days);

      if (days >= 2) {
        return `${days} days`;
      } else {
        const hours = Math.floor(timeDiff / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      }
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    // Update every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [trialEndTime]);

  return (
    <div className={`trial-timer-hanging-wrapper ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      <div className="trial-timer">
        <FaClock className="timer-icon" />
        <span className="timer-text">Trial expires in: {timeLeft}</span>
      </div>
      <div className="hanging-sign-outer">
        <div className="hanging-dot"></div>
        <svg className="hanging-lines" width="80" height="30">
          <line x1="40" y1="0" x2="10" y2="30" />
          <line x1="40" y1="0" x2="70" y2="30" />
        </svg>
        <div className="hanging-sign">
          Please complete your full payment before the expiration time.<br />Your time is running
        </div>
      </div>
    </div>
  );
};

export default TrialTimer; 