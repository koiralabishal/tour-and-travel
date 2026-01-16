import React from 'react';
import { FaLock, FaHeadset, FaExclamationTriangle, FaMoneyBillWave, FaCheck } from 'react-icons/fa';
import '../styles/trialExpired.css';

const TrialExpired = ({ 
  onContactSupport, 
  supportEmail = 'koiralabishal3@gmail.com'
}) => {
  return (
    <div className="trial-expired-page">
      <div className="trial-expired-container">
        <div className="warning-banner">
          <FaExclamationTriangle className="warning-icon" />
          <span>Payment Status: Pending</span>
        </div>

        <div className="trial-expired-content">
          <div className="trial-expired-icon">
            <FaLock />
          </div>
          
          <div className="trial-expired-header">
            <h1 className="trial-expired-title">Access Temporarily Restricted</h1>
          </div>

          <div className="payment-warning">
            <div className="warning-header">
              <FaMoneyBillWave className="payment-icon" />
              <h2>Important Payment Notice</h2>
            </div>
            <div className="warning-cards">
              <div className="warning-card">
                <div className="card-icon">
                  <FaCheck />
                </div>
                <h3>Full Payment Required</h3>
                <p>Complete payment is mandatory for service access</p>
              </div>
              <div className="warning-card">
                <div className="card-icon">
                  <FaCheck />
                </div>
                <h3>No Partial Payments</h3>
                <p>Only full payments are accepted</p>
              </div>
              <div className="warning-card">
                <div className="card-icon">
                  <FaCheck />
                </div>
                <h3>Immediate Action</h3>
                <p>Avoid service interruption</p>
              </div>
            </div>
          </div>

          <div className="features-section">
            <h2>Premium Features Awaiting Activation</h2>
            <div className="features-grid">
              <div className="feature-item">
                <div className="check-circle">
                  <FaCheck />
                </div>
                <span>Customizable Trip Duration</span>
              </div>
              <div className="feature-item">
                <div className="check-circle">
                  <FaCheck />
                </div>
                <span>Professional Guide Services</span>
              </div>
              <div className="feature-item">
                <div className="check-circle">
                  <FaCheck />
                </div>
                <span>All-Inclusive Transportation</span>
              </div>
              <div className="feature-item">
                <div className="check-circle">
                  <FaCheck />
                </div>
                <span>Visa Documentation Support</span>
              </div>
              <div className="feature-item">
                <div className="check-circle">
                  <FaCheck />
                </div>
                <span>Exclusive Package Discounts</span>
              </div>
              <div className="feature-item">
                <div className="check-circle">
                  <FaCheck />
                </div>
                <span>24/7 Customer Support</span>
              </div>
            </div>
          </div>

          <div className="support-section">
            <div className="support-content">
              <h2>Need Assistance?</h2>
              <p>Our support team is ready to help with your payment verification</p>
              <button className="contact-support-btn" onClick={onContactSupport}>
                <FaHeadset />
                Contact Support Now
              </button>
              <div className="support-info">
                <a href={`mailto:${supportEmail}`} className="support-email">
                  {supportEmail}
                </a>
                <p className="urgent-notice">
                  ⚠️ Service access may be affected until full payment is completed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrialExpired;