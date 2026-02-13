import React ,{useState} from 'react';
import ServiceCard from '../components/ServiceCard';
import ServiceDetail from '../components/ServiceDetail';
import './css/Services.css';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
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
      title: 'Inspection',
      description: 'Local meetups for better inspection',
      detailedDescription: 'Schedule in-person inspections with certified mechanics at convenient locations near you. Our partners provide comprehensive 150-point checks before purchase.',
      features: [
        '150-point inspection',
        'Certified mechanics',
        'Digital inspection report'
      ],
      icon: '🔍'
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
    {
      title: 'Localized searches',
      description: 'Find vehicles near you with intelligent location filters',
      detailedDescription: 'Our smart location technology helps you find the best deals in your neighborhood with precise distance calculations and local market insights.',
      features: [
        '5km/10km/25km radius search',
        'Neighborhood price comparisons',
        'Local dealership integration'
      ],
      icon: '📍'
    },
    {
      title: 'No transaction fees',
      description: 'Sell your car stress-free with zero hidden charges',
      detailedDescription: 'Keep 100% of your sale price with our completely free platform. No listing fees, no success fees, no surprise charges - ever.',
      features: [
        'No seller commissions',
        'No buyer premiums',
        'No subscription required'
      ],
      icon: '₹🚫'
    }
  ];

  const handleCardClick = (service) => {
    setSelectedService(service);
  };

  const handleCloseDetail = () => {
    setSelectedService(null);
  };

  return (
    <div className="services-page">
      <h1>Our Services</h1>
      <p className="services-intro">
        We offer comprehensive solutions for all your automotive needs
      </p>
      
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
    </div>
  );
};

export default Services;