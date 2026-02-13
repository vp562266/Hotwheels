import React, { useState, useEffect } from 'react';
import ImageSlider from '../components/ImageSlider';
import ServiceCard from '../components/ServiceCard';
import ServiceDetail from '../components/ServiceDetail';
import CarCard from '../components/CarCard';
import { Link } from 'react-router-dom';
import './css/Home.css';

const Home = () => {
  const [recommendedCars, setRecommendedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  const slides = [
    { image: '/images/slide1.jpg', title: 'Find Your Dream Car', description: 'Best deals on quality used cars' },
    { image: '/images/slide2.jpg', title: 'Sell Your Car Easily', description: 'Reach thousands of potential buyers' },
    { image: '/images/slide3.jpg', title: 'Trusted Platform', description: 'Verified sellers and buyers' }
  ];

  const services = [
    {
      title: 'Car Valuation',
      description: 'Get an accurate estimate of your car\'s market value',
      detailedDescription: 'Our AI-powered tool analyzes thousands of similar vehicles in your area to provide the most accurate market price. Get instant valuation based on make, model, year, mileage and condition.',
      features: [
        'Instant valuation report',
        'Price comparison tool',
        'Market trends analysis'
      ],
      icon: '💰'
    },
    {
      title: 'Large Market',
      description: 'Find the many cars nationwide',
      detailedDescription: 'Access our extensive network of sellers across the country with the largest inventory of verified used vehicles. Find exactly what you\'re looking for with our nationwide reach.',
      features: [
        '10,000+ active listings',
        'Nationwide search radius',
        'Daily new arrivals'
      ],
      icon: '🌐'
    },
    {
      title: 'Peer-to-Peer communication',
      description: 'Communicate securely via calls/messages',
      detailedDescription: 'Our secure messaging system allows direct communication between buyers and sellers while protecting your personal information until you\'re ready to share it.',
      features: [
        'Encrypted messaging',
        'Anonymous initial contact',
        'Call/SMS protection'
      ],
      icon: '📞'
    },
  ];

  const handleCardClick = (service) => {
    setSelectedService(service);
  };

  const handleCloseDetail = () => {
    setSelectedService(null);
  };

  useEffect(() => {
    const fetchRecommendedCars = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/cars?limit=6');
        if (!response.ok) {
          throw new Error('Failed to fetch recommended cars');
        }
        const data = await response.json();
        setRecommendedCars(Array.isArray(data) ? data.slice(0, 6) : []);
      } catch (err) {
        setError(err.message);
        setRecommendedCars([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendedCars();
  }, []);

  return (
    <div className="home">
      <ImageSlider slides={slides} />
      
      <section className="services-section">

        <h2>Our Services</h2>
        <div className="services-grid">
        {services.map((service) => (
          <ServiceCard 
            key={service.id}
            service={service}
            onClick={() => handleCardClick(service)}
          />
        ))}
      </div>

      {/* Detailed View Overlay */}
      {selectedService && (
        <div className="service-detail-overlay">
          <div className="service-detail-card">
            <button className="close-button" onClick={handleCloseDetail}>
              ×
            </button>
            <ServiceDetail service={selectedService} />
          </div>
        </div>
      )}
       </section>
    
      <section className="recommended-cars">
        <h2>Recommended Cars</h2>
        {loading ? (
          <div className="loading">Loading recommended cars...</div>
        ) : error ? (
          <div className="error">Error: {error}</div>
        ) : (
          <>
            <div className="cars-container">
              {recommendedCars.map(car => (
                <CarCard key={car._id || car.id} car={car} />
              ))}
            </div>
            <Link to="/car-market" className="see-more">See More...</Link>
          </>
        )}
      </section>
    </div>
  );
};

export default Home;