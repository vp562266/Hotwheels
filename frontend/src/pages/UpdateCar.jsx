import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './css/UpdateCarForm.css';

const UpdateCarForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState({
    model: '',
    company: '',
    price: 0,
    fuel_type: 'Petrol',
    contact: '',
    email: '',
    mileage: 0,
    km: 0,
    year: new Date().getFullYear(),
    location: '',
    description: '',
    images: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newImages, setNewImages] = useState([]);
  const [imagesToDelete, setImagesToDelete] = useState([]);
  const [success, setSuccess] = useState(false); 


  useEffect(() => {
    const fetchCarData = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/cars/${id}`);
        setCar(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch car data');
        setLoading(false);
      }
    };

    fetchCarData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCar(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'mileage' || name === 'km' || name === 'year' 
        ? Number(value) 
        : value
    }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const availableSlots = 5 - (car.images.length - imagesToDelete.length);
      const files = Array.from(e.target.files).slice(0, availableSlots);
      setNewImages(files);
    }
  };

  const handleRemoveExisting = (imageName) => {
    setImagesToDelete([...imagesToDelete, imageName]);
    setCar(prev => ({
      ...prev,
      images: prev.images.filter(img => img !== imageName)
    }));
  };
  
  const handleRemoveNew = (index) => {
    setNewImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
  
    try {
      const formData = new FormData();
      
      // Append all fields except images
      Object.entries(car).forEach(([key, value]) => {
        if (key !== 'images' && key !== '_id') {
          formData.append(key, value);
        }
      });
  
      // Append images to delete
      imagesToDelete.forEach(img => {
        formData.append('imagesToDelete', img);
      });
  
      // Append new images
      newImages.forEach(file => {
        formData.append('images', file);
      });
  
      console.log('FormData contents:');
      for (let [key, value] of formData.entries()) {
        console.log(key, value);
      }
  
      const response = await axios.put(
        `http://localhost:5000/api/cars/${id}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );
  
      setSuccess(true); // Show success message
      
      // Redirect after 5 seconds
      setTimeout(() => {
        navigate('/car-market');
      }, 5000);
    } catch (err) {
      console.error('Full error object:', err);
      console.error('Error response:', err.response);
      setError(
        err.response?.data?.message || 
        err.response?.data?.error || 
        err.message || 
        'Update failed'
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading car data...</div>;
  if (error) return <div className="error">{error}</div>;


  return (
    <div className="update-car-form">
        {success && (
        <div className="success-toast">
          <div className="success-content">
            <svg className="success-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" />
            </svg>
            <h3>Car Updated Successfully!</h3>
            <p>You'll be redirected to the car market in few seconds...</p>
          </div>
        </div>
      )}
      <h2>Update Car Details</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Company:</label>
          <input
            type="text"
            name="company"
            value={car.company}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Model:</label>
          <input
            type="text"
            name="model"
            value={car.model}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Price ($):</label>
            <input
              type="number"
              name="price"
              value={car.price}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Year:</label>
            <input
              type="number"
              name="year"
              value={car.year}
              onChange={handleChange}
              min="1900"
              max={new Date().getFullYear()}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Kilometers:</label>
            <input
              type="number"
              name="km"
              value={car.km}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Mileage (kmpl):</label>
            <input
              type="number"
              name="mileage"
              value={car.mileage}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Fuel Type:</label>
          <select
            name="fuel_type"
            value={car.fuel_type}
            onChange={handleChange}
            required
          >
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
            <option value="CNG">CNG</option>
          </select>
        </div>

        <div className="form-group">
          <label>Location:</label>
          <input
            type="text"
            name="location"
            value={car.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Contact Number:</label>
          <input
            type="text"
            name="contact"
            value={car.contact}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={car.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description:</label>
          <textarea
            name="description"
            value={car.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Current Images:</label>
          <div className="current-images">
            {car.images.map((img, index) => (
              <div key={index} className="image-thumbnail">
                <img 
                  src={`http://localhost:5000/uploads/${img}`} 
                  alt={`Car ${index}`}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="image-upload-section">
        <h3>Car Images</h3>
        
        {/* Current Images */}
        <div className="current-images">
          {car.images.map((img, index) => (
            <div key={index} className="image-preview">
              <img 
                src={`http://localhost:5000/uploads/${img}`} 
                alt={`Car ${index}`}
                onError={(e) => {
                  e.target.src = '/placeholder-image.jpg';
                }}
              />
              <button 
                type="button" 
                onClick={() => handleRemoveExisting(img)}
              >
                x 
              </button>
            </div>
          ))}
        </div>
        
        {/* New Images */}
        <div className="new-images">
          {newImages.map((file, index) => (
            <div key={index} className="image-preview">
              <img 
                src={URL.createObjectURL(file)} 
                alt={`Preview ${index}`}
              />
              <button 
                type="button" 
                onClick={() => handleRemoveNew(index)}
                className="remove-image-btn"
              >
                X
              </button>
            </div>
          ))}
        </div>
        
        {/* File Input */}
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageChange}
          disabled={(car.images.length - imagesToDelete.length + newImages.length) >= 5}
        />
        <small>Maximum 5 images ({(car.images.length - imagesToDelete.length + newImages.length)}/5 used)</small>
      </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button type="button" onClick={() => navigate(-1)}>
            Cancel
          </button>
          <button type="submit" disabled={loading}>
            {loading ? 'Updating...' : 'Update Car'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateCarForm;