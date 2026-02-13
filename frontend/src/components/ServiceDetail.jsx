const ServiceDetail = ({ service }) => {
    return (
      <div className="service-detail-content">
        <div className="detail-icon">{service.icon}</div>
        <h2>{service.title}</h2>
        <p className="detail-description">{service.detailedDescription}</p>
        
        {service.features && (
          <ul className="detail-features">
            {service.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        )}
      </div>
    );
  };

export default ServiceDetail;