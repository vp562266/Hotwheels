import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import UsernameVerification from '../components/UsernameVerification.jsx';
import './css/CarDetails.css';

// Define your API base URL (usually from environment variables)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const PhoneReveal = ({ phoneNumber }) => {
  const [showOptions, setShowOptions] = useState(false);
  const formatNumber = (number) => {
    if (!number) return '';
    
    // Remove all non-digit characters
    const cleanedNumber = number.replace(/\D/g, '');
    
    // If number starts with country code (like 91 for India), return as is
    if (cleanedNumber.length > 10) return cleanedNumber;
    
    // Otherwise, assume it's an Indian number and add country code
    return `91${cleanedNumber}`;
  };
  // Check if the number is likely a WhatsApp number
  const isWhatsAppNumber = (number) => {
    if (!number) return false;
    // Remove all non-digit characters
    const cleanedNumber = number.replace(/\D/g, '');
    // WhatsApp typically uses mobile numbers (not landlines)
    // This regex works for Indian numbers (10 digits starting with 6-9)
    const mobileRegex = /^[6-9]\d{9}$/;
    return mobileRegex.test(cleanedNumber);
  };

  const toggleOptions = (e) => {
    e.preventDefault();
    setShowOptions(!showOptions);
  };

  const handleAction = (action, e) => {
    e.preventDefault();
    e.stopPropagation();
    const formattedNumber = formatNumber(phoneNumber);
    // Handle different actions (call, sms, whatsapp)
    switch(action) {
      case 'call':
        window.open(`tel:+${formattedNumber }`);
        break;
      case 'sms':
        window.open(`sms:+${formattedNumber }`);
        break;
      case 'whatsapp':
        window.open(`https://wa.me/${formattedNumber}`);
        break;
    }
    setShowOptions(false);
  };

  return (
    <div className="phone-reveal-container">
      <span 
        className={`masked-info ${showOptions ? 'active' : ''}`} 
        onClick={toggleOptions}
      >
        <a 
          href={`tel:${phoneNumber}`} 
          className="revealed-number" 
          onClick={(e) => e.preventDefault()}
        >
          <span className="masked">
            {phoneNumber.substring(0, 3)}****{phoneNumber.slice(-2)}
          </span>
        </a>
      </span>

      {showOptions && (
        <div className="phone-options">
          <button onClick={(e) => handleAction('call', e)} className="phone-option">
            <i className="fas fa-phone"></i> Call
          </button>
          <button onClick={(e) => handleAction('sms', e)} className="phone-option">
            <i className="fas fa-comment-alt"></i> SMS
          </button>
          {isWhatsAppNumber(phoneNumber) && (
            <button onClick={(e) => handleAction('whatsapp', e)} className="phone-option whatsapp-option">
              <i className="fab fa-whatsapp"></i> WhatsApp
            </button>
          )}
        </div>
      )}
    </div>
  );
};

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [actionType, setActionType] = useState(null);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const fetchCarDetails = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/cars/${id}`);
        setCar(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch car details');
        setLoading(false);
      }
    };

    fetchCarDetails();
  }, [id]);

  const nextImage = () => {
    if (!car?.images) return;
    setCurrentImageIndex(prev =>
      prev === car.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    if (!car?.images) return;
    setCurrentImageIndex(prev =>
      prev === 0 ? car.images.length - 1 : prev - 1
    );
  };

  const handleActionClick = async (type) => {
    setActionType(type);
    
    // Check if user is logged in
    const token = localStorage.getItem('token');
    
    if (token) {
      try {
        // Get the current user's profile
        const profileResponse = await axios.get(`${API_BASE_URL}/api/profile`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (profileResponse.data && profileResponse.data.data && profileResponse.data.data.username) {
          // If logged in user's username matches the car's username, no need for verification
          if (profileResponse.data.data.username === car.username) {
            setIsVerified(true);
            if (type === 'edit') {
              navigate(`/edit-car/${car._id}`);
            } else if (type === 'delete') {
              handleDelete();
            }
            return;
          }
        }
      } catch (err) {
        console.error('Error fetching user profile:', err);
      }
    }
    
    // If not logged in or username doesn't match, show username verification
    setShowUsernameModal(true);
  };

  const handleDelete = async (verifiedEmail = null) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this listing? This action cannot be undone.'
    );
    
    if (!confirmDelete) return;
  
    try {
      setLoading(true);
      setError('');
  
      // Prepare request data
      const requestData = {
        email: verifiedEmail || car.email // Send the verified email or car's email
      };
  
      const response = await axios.delete(
        `${API_BASE_URL}/api/cars/${car._id}`,
        {
          data: requestData, // Send data in the request body
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
  
      if (response.data.success) {
        alert('Car listing deleted successfully!');
        navigate('/car-market');
      }
    } catch (err) {
      console.error('Full delete error:', err.response?.data || err);
      setError(
        err.response?.data?.message || 
        'Failed to delete listing. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySuccess = () => {
    setIsVerified(true);
    setShowUsernameModal(false);

    if (actionType === 'edit') {
      navigate(`/edit-car/${car._id}`);
    } else if (actionType === 'delete') {
      handleDelete();
    }
  };

  if (loading) return <div className="loading">Loading car details...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!car) return <div className="not-found">Car not found</div>;

  return (
    <div className="car-details">
      <div className="car-images">
        <div className="main-image">
          <img
            src={car.images?.[currentImageIndex] ?
              `${API_BASE_URL}/uploads/${car.images[currentImageIndex]}` :
              `${API_BASE_URL}/uploads/default-car.jpg`}
            alt={`${car.company} ${car.model}`}
            onError={(e) => {
              e.target.src = `${API_BASE_URL}/uploads/default-car.jpg`;
            }}
          />
          {car.images.length > 1 && (
            <>
              <button className="nav-btn prev" onClick={prevImage}>&lt;</button>
              <button className="nav-btn next" onClick={nextImage}>&gt;</button>
            </>
          )}
        </div>
        {car.images.length > 1 && (
          <div className="thumbnail-container">
            {car.images.map((img, index) => (
              <img
                key={index}
                src={`${API_BASE_URL}/uploads/${img}`}
                alt={`Thumbnail ${index}`}
                className={index === currentImageIndex ? 'active' : ''}
                onClick={() => setCurrentImageIndex(index)}
                onError={(e) => {
                  e.target.src = `${API_BASE_URL}/uploads/default-car.jpg`;
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="car-info">
        <div className="details-grid">
          <div className="sell-info">
            <span className="label">Car Model</span>
            <span className="value">{car.company} {car.model}</span>
          </div>
          <div className="sell-info">
            <span className="label">Price</span>
            <span className="value">{(car.price || 0).toLocaleString()}</span>
          </div>
        </div>
        <div className="details-grid">
          <div className="detail-item">
            <span className="label">Year:</span>
            <span className="value">{car.year || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="label">Kilometers:</span>
            <span className="value">{(car.km || 0).toLocaleString()} km</span>
          </div>
          <div className="detail-item">
            <span className="label">Mileage:</span>
            <span className="value">{car.mileage || 'N/A'} kmpl</span>
          </div>
          <div className="detail-item">
            <span className="label">Location:</span>
            <span className="value">{car.location || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="label">Fuel Type:</span>
            <span className="value">{car.fuel_type || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="label">Posted:</span>
            <span className="value">
              {car.createdAt ? new Date(car.createdAt).toLocaleDateString() : 'N/A'}
            </span>
          </div>
        </div>

        <div className="seller-info">
          <h3>Description</h3>
          <p>{car.description || 'No description available'}</p>
        </div>

        <div className="seller-info">
          <h3>Seller Information</h3>
          <p className="contact-field">
            <strong>Contact:</strong>
            {car.contact ? (
              <PhoneReveal phoneNumber={car.contact} />
            ) : (
              'N/A'
            )}
          </p>
        </div>
        
        <div className="actions">
          <Link to="/car-market" className="back-btn">Back to Market</Link>
          <button
            className="edit-btn"
            onClick={() => handleActionClick('edit')}
          >
            Edit Details
          </button>

          <button
            className="delete-btn"
            onClick={() => isVerified ? handleDelete() : handleActionClick('delete')}
          >
            Delete Listing
          </button>
        </div>
      </div>

      {showUsernameModal && (
        <UsernameVerification
          carId={car._id}
          carEmail={car.email}
          onVerify={() => {
            setShowUsernameModal(false);
            if (actionType === 'delete') {
              handleDelete();
            } else if (actionType === 'edit') {
              navigate(`/edit-car/${car._id}`);
            }
          }}
          onCancel={() => setShowUsernameModal(false)}
        />
      )}
    </div>
  );
};

export default CarDetails;