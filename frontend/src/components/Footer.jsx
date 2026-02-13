import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin,
  FaHeart,
  FaRegHeart,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt
} from 'react-icons/fa';
import './css/Footer.css';

const Footer = () => {
  const [liked, setLiked] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const location = useLocation();

  const isAuthPage = location.pathname === '/auth' ;
  if (isAuthPage) {
    return null;
  }

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Info */}
        <div className="footer-section">
          <h3>HotWheels</h3>
          <p>Your trusted peer-to-peer marketplace for buying and selling pre-owned cars directly between owners.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/safety">Safety Tips</a></li>
            <li><a href="/car-market">Car Market</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <div className="contact-info">
  <p>
    <a href="tel:+919016006875" style={{textDecoration: 'none', color: 'inherit'}}>
      <span style={{margin: '0 10px 0 0'}}><FaPhone /></span> +91 90160 06875
    </a>
  </p>
  <p>
    <a href="mailto:ketanbhudev@gmail.com" style={{textDecoration: 'none', color: 'inherit'}}>
    <span style={{margin: '0 10px 0 0'}}><FaEnvelope /></span> ketanbhudev@gmail.com
    </a>
  </p>
  <p>
    <a 
      href="https://www.google.com/maps/place/Memnagar,+Ahmedabad,+Gujarat" 
      target="_blank" 
      rel="noopener noreferrer"
      style={{textDecoration: 'none', color: 'inherit'}}
    >
      <span style={{margin: '0 10px 0 0'}}><FaMapMarkerAlt /></span> Memnagar, Ahmedabad
    </a>
  </p>
</div>
        </div>
      </div>

      <div className="footer-bottom">
      <div className="social-icons">
            <a href="#" aria-label="Facebook"><FaFacebook /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
          </div>
          <br/>
        <div className="copyright">
          &copy; {new Date().getFullYear()} <a href="/" className="link">HotWheels.</a> All rights reserved.
        </div>
        </div>
    </footer>
  );
};

export default Footer;