import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addCar } from '../api/carApi';
import './css/AddCar.css';

const AddCar = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    model: '',
    company: '',
    price: '',
    fuel_type:'Petrol',
    mileage: '',
    km: '',
    year: '',
    location: '',
    description: '',
    images: []
  });
  const [previewImages, setPreviewImages] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    if (files.length > 5) {
      setError('You can upload maximum 5 images');
      return;
    }
    
    const imagesArray = files.map(file => URL.createObjectURL(file));
    setPreviewImages(imagesArray);
    
    setFormData(prev => ({
      ...prev,
      images: files
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    try {
      const formDataToSend = new FormData();
      
      // Append all fields except images
      Object.keys(formData).forEach(key => {
        if (key !== 'images') {
          formDataToSend.append(key, formData[key]);
        }
      });
      
      // Append all images
      formData.images.forEach(image => {
        formDataToSend.append('images', image);
      });
      
      const response = await addCar(formDataToSend);
      setSuccess('Car added successfully!');
      setTimeout(() => navigate('/car-market'), 2000);
    } catch (err) {
      console.error('Full error details:', {
        message: err.message,
        response: err.response?.data,
        status: err.response?.status,
        headers: err.response?.headers,
        config: err.config
      });
      
      const serverMessage = err.response?.data?.message || 
                           err.response?.data?.error ||
                           'Server error occurred';
      setError(`Error: ${serverMessage}`);
    }
  };

  return (
    <div className="add-car">
      <h1>Sell Your Car</h1>
      {error && <div className="alert error">{error}</div>}
      {success && <div className="alert success">{success}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Model Name</label>
          <input 
            type="text" 
            name="model" 
            value={formData.model} 
            onChange={handleChange} 
            required 
            placeholder='Harrier Pure Plus S'
          />
        </div>
        
        <div className="form-group">
          <label>Company</label>
          <input 
            type="text" 
            name="company" 
            value={formData.company} 
            onChange={handleChange} 
            required
            placeholder='Tata'
          />
        </div>
        
        <div className="form-group">
          <label>Price</label>
          <input 
            type="textbox" 
            name="price" 
            value={formData.price} 
            onChange={handleChange} 
            required 
            placeholder='1550000'  
          /> 
        </div>
        
        <div className="form-group"> 
        <label>Fuel Type</label>
          <div className="custom-select">
            <select
              name="fuel_type"
              value={formData.fuel_type}
              onChange={handleChange}
              required
            >
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
              <option value="CNG">CNG</option>
            </select>
            <span className="select-arrow">▼</span>
          </div>
        </div>

        <div className="form-group">
            <label>Year</label>
            <input 
              type="textbox" 
              name="year" 
              value={formData.year} 
              onChange={handleChange} 
              min="1900" 
              max={new Date().getFullYear()} 
              required 
              placeholder='2020'
            />
        </div>
        
        <div className="form-group">
          <label>Kilometers Driven</label>
          <input 
            type="textbox" 
            name="km" 
            value={formData.km} 
            onChange={handleChange} 
            required 
            placeholder='15000'
          />
        </div>
        
        <div className="form-group">
          <label>Mileage (kmpl)</label>
          <input 
            type="textbox" 
            name="mileage" 
            value={formData.mileage} 
            onChange={handleChange} 
            required 
            placeholder='20'
          />
        </div>
        
        <div className="form-group">
          <label>Location</label>
          <input 
            type="text" 
            name="location" 
            value={formData.location} 
            onChange={handleChange} 
            required
            placeholder='Ahmedabad' 
          />
        </div>
        
        <div className="form-group">
          <label>Contact Number</label>
          <input 
            type="tel" 
            name="contact" 
            value={formData.contact} 
            onChange={handleChange} 
            required 
            placeholder='9875XXXXXX'
          />
        </div>
        
        <div className="form-group">
          <label>Email (Please remember for future use i.e. Update/Delete Car details)</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder='abc1234@gmail.com'
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Description</label>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleChange} 
            rows="5"
            required
            placeholder='Additional Car Details'
          ></textarea>
        </div>
        
        <div className="form-group">
          <label>Car Images (Max 5)</label>
          <input 
            type="file" 
            accept="image/*" 
            multiple 
            onChange={handleImageChange} 
            required 
          />
          <div className="image-preview">
            {previewImages.map((img, index) => (
              <img key={index} src={img} alt={`Preview ${index}`} />
            ))}
          </div>
        </div>
        
        <button type="submit" className="submit-btn">Submit Car Details</button>
      </form>
    </div>
  );
};

export default AddCar;