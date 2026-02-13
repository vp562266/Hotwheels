import React, { useState, useEffect } from 'react';
import './css/ImageSlider.css';

function ImageSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Sample slider images (replace with your actual images)
  const slides = [
    {
      image: 'images/1.jpg',
      title: 'Quality Used Cars',
      description: 'Find the perfect vehicle for your needs'
    },
    {
      image: '/images/2.jpg',
      title: 'Affordable Prices',
      description: 'Great deals on reliable vehicles'
    },
    {
      image: '/images/3.jpg',
      title: 'Large Market',
      description: 'Find the many cars nationwide'
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="slider-container">
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="slide-content">
            <h2>{slide.title}</h2>
            <p>{slide.description}</p>
          </div>
        </div>
      ))}
      <div className="slider-controls">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageSlider;