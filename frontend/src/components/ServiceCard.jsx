import React from 'react';
import './css/ServiceCard.css'; // Optional styling

const ServiceCard = ({ service, onClick }) => {
  return (
    <div className="service-card" onClick={onClick}>
      <div className="service-icon">{service.icon}</div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </div>
  );
};

export default ServiceCard;