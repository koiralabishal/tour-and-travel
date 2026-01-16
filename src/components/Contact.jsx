import React, { useState, useEffect, useRef } from 'react';
// import './Contact.css';
import '../styles/contact.css';
import { 
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, 
  FaFacebookF, FaInstagram, FaTiktok, FaClock,
  FaPhoneVolume, FaPaperPlane, FaDirections, FaBuilding,
  FaMobileAlt, FaSun, FaCloudSun, FaShareAlt, FaHeadset,
  FaCertificate, FaUsers
} from 'react-icons/fa';
import emailjs from '@emailjs/browser';
// EmailJS configuration
const EMAILJS_SERVICE_ID = "service_1234";  // Your EmailJS service ID
const EMAILJS_TEMPLATE_ID = "template_1234"; // Your EmailJS template ID
const EMAILJS_PUBLIC_KEY = "SRCIP1SCxdlAUFwQl";   // Your EmailJS public key
const RECIPIENT_EMAIL = "twinstravelspkr@gmail.com"; // Your fixed recipient email

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [stats, setStats] = useState({
    happyClients: 0,
    toursCompleted: 0,
    yearsExperience: 0
  });

  useEffect(() => {
    // Initialize EmailJS
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      const templateParams = {
        to_name: "Twins Brother Tours & Travels Pvt. Ltd.",
        to_email: RECIPIENT_EMAIL,
        from_name: formData.name,
        from_email: formData.email,
        reply_to: formData.email,
        subject: `New Inquiry: ${formData.subject}`,
        template_params: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          date: new Date().toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            timeZoneName: 'short'
          })
        },
        html_message: `
          <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 0; background-color: #ffffff;">
            <!-- Header with Logo Background -->
            <div style="background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); padding: 30px 20px; text-align: center; border-radius: 10px 10px 0 0;">
              <img src="https://ibb.co/N6ncnz1R" alt="Twins Brother Tours & Travels Pvt. Ltd." style="width: 150px; height: auto; margin-bottom: 15px; border-radius: 5px;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">Twins Brother Tours & Travels Pvt. Ltd.</h1>
              <p style="color: #ffffff; opacity: 0.9; margin: 10px 0 0; font-size: 16px;">New Inquiry Received</p>
            </div>

            <!-- Timestamp -->
            <div style="background-color: #f8f9fa; padding: 15px; text-align: center; border-bottom: 2px solid #edf2f7;">
              <p style="color: #718096; margin: 0; font-size: 14px;">
                <span style="display: inline-block; margin-right: 5px;">📅</span>
                {{template_params.date}}
              </p>
            </div>

            <!-- Main Content -->
            <div style="padding: 30px 20px;">
              <!-- Contact Details Section -->
              <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 25px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                <h3 style="color: #2d3748; margin: 0 0 20px; font-size: 20px; border-bottom: 2px solid #edf2f7; padding-bottom: 10px;">
                  <span style="display: inline-block; margin-right: 8px;">👤</span> Contact Details
                </h3>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; color: #4a5568; font-weight: 600; width: 100px;">Name:</td>
                    <td style="padding: 12px 0; color: #2d3748;">{{template_params.name}}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #4a5568; font-weight: 600;">Email:</td>
                    <td style="padding: 12px 0; color: #2d3748;">
                      <a href="mailto:{{template_params.email}}" style="color: #3182ce; text-decoration: none;">{{template_params.email}}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #4a5568; font-weight: 600;">Phone:</td>
                    <td style="padding: 12px 0; color: #2d3748;">
                      <a href="tel:{{template_params.phone}}" style="color: #3182ce; text-decoration: none;">{{template_params.phone}}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #4a5568; font-weight: 600;">Subject:</td>
                    <td style="padding: 12px 0; color: #2d3748;">{{template_params.subject}}</td>
                  </tr>
                </table>
              </div>

              <!-- Message Section -->
              <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 25px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                <h3 style="color: #2d3748; margin: 0 0 20px; font-size: 20px; border-bottom: 2px solid #edf2f7; padding-bottom: 10px;">
                  <span style="display: inline-block; margin-right: 8px;">✉️</span> Message
                </h3>
                <div style="color: #2d3748; line-height: 1.8; white-space: pre-wrap; background: #f8f9fa; padding: 15px; border-radius: 6px; font-size: 15px;">
                  {{template_params.message}}
                </div>
              </div>
            </div>

            <!-- Footer -->
            <div style="background-color: #1e3c72; color: #ffffff; padding: 30px 20px; text-align: center; border-radius: 0 0 10px 10px;">
              <div style="margin-bottom: 20px;">
                <h3 style="margin: 0 0 15px; font-size: 18px; color: #ffffff;">Twins Brother Tours & Travels Pvt. Ltd.</h3>
                <p style="margin: 5px 0; font-size: 14px; color: rgba(255,255,255,0.9);">Your Trusted Travel Partner</p>
              </div>
              <div style="font-size: 13px; color: rgba(255,255,255,0.8);">
                <p style="margin: 5px 0;">To reply, simply respond to this email.</p>
                <p style="margin: 5px 0;">This is an automated message from our contact form.</p>
              </div>
            </div>
          </div>
        `
      };

      // Send email using EmailJS
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      if (response.status === 200) {
        setSubmitStatus({
          type: 'success',
          message: 'Thank you for your message! We will get back to you soon.'
        });
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        form.current.reset();
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      setSubmitStatus({
        type: 'error',
        message: 'Failed to send message. Please try again or contact us directly.'
      });
    } finally {
      setIsSubmitting(false);
      
      // Clear status message after 5 seconds
      setTimeout(() => {
        setSubmitStatus({ type: '', message: '' });
      }, 5000);
    }
  };

  useEffect(() => {
    // Animate stats numbers
    const targetStats = {
      happyClients: 2500,
      toursCompleted: 1200,
      yearsExperience: 10
    };

    const duration = 3000; // 2 seconds
    const steps = 10;
    const interval = duration / steps;

    const incrementValues = {
      happyClients: targetStats.happyClients / steps,
      toursCompleted: targetStats.toursCompleted / steps,
      yearsExperience: targetStats.yearsExperience / steps
    };

    let currentStep = 0;

    const timer = setInterval(() => {
      if (currentStep < steps) {
        setStats(prevStats => ({
          happyClients: Math.min(Math.round(prevStats.happyClients + incrementValues.happyClients), targetStats.happyClients),
          toursCompleted: Math.min(Math.round(prevStats.toursCompleted + incrementValues.toursCompleted), targetStats.toursCompleted),
          yearsExperience: Math.min(Math.round(prevStats.yearsExperience + incrementValues.yearsExperience), targetStats.yearsExperience)
        }));
        currentStep++;
      } else {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const socialLinks = [
    { icon: <FaWhatsapp />, name: 'WhatsApp', link: 'tel:+9779860731806', color: '#25D366' },
    { icon: <FaFacebookF />, name: 'Facebook', link: 'https://www.facebook.com/profile.php?id=100049264186964&mibextid=ZbWKwL', color: '#1877F2' },
    // { icon: <FaInstagram />, name: 'Instagram', link: '#', color: '#E4405F' },
    { icon: <FaTiktok />, name: 'TikTok', link: 'https://www.tiktok.com/@twinsbrotherstravels?_t=ZS-8wyJbBSadUo&_r=1', color: '#000000' }
  ];

  const businessHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM', isOpen: true },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM', isOpen: true },
    { day: 'Sunday', hours: 'Closed', isOpen: false }
  ];

  // Add this CSS at the end of your existing styles in the same file
  const markerStyles = `
    .location-marker {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 2;
      cursor: pointer;
    }

    .location-marker i {
      font-size: 40px;
      color: #ff4e4e;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
    }

    .marker-info {
      position: absolute;
      top: -80px;
      left: 50%;
      transform: translateX(-50%);
      background: white;
      padding: 10px 15px;
      border-radius: 8px;
      box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      min-width: 200px;
      text-align: center;
    }

    .marker-info h4 {
      color: var(--primary-color);
      margin: 0 0 5px;
      font-size: 1rem;
    }

    .marker-info p {
      color: var(--secondary-color);
      margin: 0;
      font-size: 0.9rem;
    }

    .location-marker:hover .marker-info {
      opacity: 1;
      visibility: visible;
      top: -100px;
    }
  `;

  return (
    <section id="contact" className="tbt-contact-section">
      <div className="tbt-contact-container">
        <div className="section-header">
          <h2 className="section-title">Get in Touch</h2>
          {/* <h2 className="section-title">Your Trusted Global Travel Partner</h2> */}
          <p className="section-description">
            Have questions about our tours or need help planning your domestic and international adventure? 
            We're here to assist you every step of the way.
          </p>
        </div>

        <div className="tbt-contact-stats-grid">
          <div className="tbt-stat-card">
            <span className="tbt-stat-number">{stats.happyClients}+</span>
            <span className="tbt-stat-label">Happy Clients</span>
          </div>
          <div className="tbt-stat-card">
            <span className="tbt-stat-number">{stats.toursCompleted}+</span>
            <span className="tbt-stat-label">Tours Completed</span>
          </div>
          <div className="tbt-stat-card">
            <span className="tbt-stat-number">{stats.yearsExperience}+</span>
            <span className="tbt-stat-label">Years Experience</span>
          </div>
        </div>

        <div className="tbt-contact-flex-container">
          <div className="tbt-contact-info-section">
            <div className="tbt-info-card">
              <div className="tbt-info-header">
                <FaMapMarkerAlt className="tbt-info-icon" />
                <h3>Our Office</h3>
              </div>
              <div className="tbt-info-content">
                <p>Twins Brothers Travels & Tours Pvt. Ltd.</p>
                <p>Pokhara-8, Nagdhunga, Pokhara</p>
                <a href="https://maps.google.com/?q=Twins+Brothers+Travels+and+Tours+Pokhara+Nagdhunga" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="tbt-direction-link">
                  <FaDirections /> Get Directions
                </a>
              </div>
            </div>

            <div className="tbt-info-card">
              <div className="tbt-info-header">
                <FaPhoneVolume className="tbt-info-icon" />
                <h3>Contact Details</h3>
              </div>
              <div className="tbt-info-content">
                <a className="tbt-contact-link">
                  <FaBuilding /> 061-544307 (Office)
                </a>
                <a href="tel:+977-9860731806" className="tbt-contact-link">
                  <FaMobileAlt /> +977-9860731806
                </a>
                <a href="tel:+977-9856044199" className="tbt-contact-link">
                  <FaMobileAlt /> +977-9856044199
                </a>
                <a href="mailto:twinstravelspkr@gmail.com" className="tbt-contact-link">
                  <FaEnvelope /> twinstravelspkr@gmail.com
                </a>
              </div>
            </div>

            <div className="tbt-info-card">
              <div className="tbt-info-header">
                <FaClock className="tbt-info-icon" />
                <h3>Business Hours</h3>
              </div>
              <div className="tbt-info-content">
                <div className="tbt-hours-row">
                  <FaSun /> <span>Sunday - Friday:</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>
                <div className="tbt-hours-row">
                  <FaCloudSun /> <span>Saturday:</span>
                  <span>9:00 AM - 1:00 PM</span>
                </div>
                <div className="tbt-hours-row tbt-emergency">
                  <FaPhoneVolume /> <span>Emergency Support:</span>
                  <span>24/7</span>
                </div>
              </div>
            </div>
          </div>

          <div className="tbt-contact-form-section">
            <div className="tbt-contact-form-container">
              <form ref={form} onSubmit={handleSubmit} className="tbt-contact-form">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your Phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="tbt-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <FaPaperPlane className="button-icon" />
                </button>

                {submitStatus.message && (
                  <div className={`submit-status ${submitStatus.type}`}>
                    {submitStatus.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        <div className="tbt-social-section">
          <h3><FaShareAlt /> Connect With Us</h3>
          <div className="tbt-social-links">
            {socialLinks.map((social, index) => (
              <a 
                key={index}
                href={social.link}
                className="tbt-social-icon"
                style={{ '--social-color': social.color }}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="tbt-map-section">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7032.047368726192!2d83.97733359291959!3d28.20659299999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39959594dcf34f91%3A0x5edd5eadfbe8c487!2sTwins%20Brothers%20Travels%20%26%20Tours%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1749827297270!5m2!1sen!2snp"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Twins Brothers Travels & Tours Location"
          ></iframe>
        </div>

        <div className="tbt-trust-grid">
          <div className="tbt-trust-card">
            <FaHeadset className="tbt-trust-icon" />
            <h4>24/7 Support</h4>
            <p>Emergency contact available round the clock</p>
          </div>
          <div className="tbt-trust-card">
            <FaCertificate className="tbt-trust-icon" />
            <h4>Licensed Agency</h4>
            <p>Fully registered by Nepal Tourism Board</p>
          </div>
          <div className="tbt-trust-card">
            <FaUsers className="tbt-trust-icon" />
            <h4>Local Expertise</h4>
            <p>10+ years of crafting Nepal adventures</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 