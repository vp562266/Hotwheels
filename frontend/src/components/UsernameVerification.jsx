import React, { useState } from 'react';
import axios from 'axios';
import './css/UsernameVerification.css';

const UsernameVerification = ({ carId, carEmail, onVerify, onCancel }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(
        "http://localhost:5000/api/cars/verify-email",
        {
          email: email.trim(),
          carId
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        onVerify();
      } else {
        setError(response.data.message || 'Verification failed');
      }
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
            setError('Please provide a valid email');
            break;
          case 403:
            setError('This email is not associated with the car');
            break;
          case 404:
            setError('Car not found');
            break;
          default:
            setError('Verification failed. Please try again.');
        }
      } else {
        setError('Network error. Please check your connection');
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Verify Ownership</h2>
        <p>Please enter your email to verify ownership</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="button-group">
            <button type="button" onClick={onCancel} disabled={loading}>
              Cancel
            </button>
            <button type="submit" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UsernameVerification;