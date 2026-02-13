import React, { useState } from 'react';
import axios from 'axios';
import './css/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'success', or 'error'
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    setStatusMessage('');
    
    try {
      const response = await axios.post('http://localhost:5000/api/contact', formData);
      
      if (response.data.success) {
        setSubmitStatus('success');
        setStatusMessage('Thank you for your message!');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      }
    } catch (err) {
      setSubmitStatus('error');
      setStatusMessage(
        err.response?.data?.message || 
        err.response?.data?.error || 
        'Failed to send message. Please try again.'
      );
    }
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <div className="contact-container">        
        <form className="contact-form" onSubmit={handleSubmit}>
          {/* Status Message with animation */}
          {submitStatus && (
            <div className="status-message" style={{
              padding: '12px',
              marginBottom: '20px',
              borderRadius: '4px',
              backgroundColor: submitStatus === 'success' ? '#d4edda' : '#f8d7da',
              color: submitStatus === 'success' ? '#155724' : '#721c24',
              border: `1px solid ${submitStatus === 'success' ? '#c3e6cb' : '#f5c6cb'}`,
              textAlign: 'center',
              animation: 'fadeIn 0.5s ease-out'
            }}>
              {statusMessage}
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your email"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
              // minLength="10"
              placeholder="Your message"
            ></textarea>
          </div>
          
          <button 
            type="submit" 
            className="submit-btn"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;