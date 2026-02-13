import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './css/Header.css';

const Header = ({isAuthenticated, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isLoggedIn = localStorage.getItem('token');
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthPage = location.pathname === '/auth' ;
  if (isAuthPage) {
    return null;
  }
  
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo on the left */}
        <Link to="/" className="navbar-logo">
          <img src='/images/HW2.png' className='logo'></img>
          <div className="running-car-container">
            <span className="logo-icon running-car"><img src='/images/tire.png'></img></span>
          </div>
        </Link>
      
        {/* Mobile menu button */}
        <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </div>
        {/* Navigation links on the right */}
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
        
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link" onClick={() => setIsOpen(false)}>
              About Us
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/services" className="nav-link" onClick={() => setIsOpen(false)}>
              Services
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/car-market" className="nav-link" onClick={() => setIsOpen(false)}>
              Car Market
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/profile" className="nav-link">
              Profile
            </Link>
            </li>
          <li className="nav-item highlight">
            <Link to="/add-car" className="nav-link highlight-link">
              Sell Your Car
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;