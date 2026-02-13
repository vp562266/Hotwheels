import React from 'react';
import { Link } from 'react-router-dom';
import './css/CarCard.css'; 

function CarCard({ car }) {
  return (
    <div className="car-card">
      <Link to={`/car/${car._id}`}>
        <div className="car-image">
          <img 
            src={car.images?.[0] ? `http://localhost:5000/uploads/${car.images[0]}` : 'http://localhost:5000/uploads/car.jpg'} 
            alt={`${car.company} ${car.model}`}
            onError={(e) => {
              e.target.src = 'http://localhost:5000/uploads/car.jpg'; // Fallback if image fails to load
            }}
          />
        </div>
        <div className="car-info">
          <h3>Year: {car.year}</h3><h2>Company: {car.company}<br/>Model: {car.model}</h2>
          <p className="price">Price: {car.price.toLocaleString()}</p>
          <p className="">{car.fuel_type.toLocaleString()}</p>
          <div className="car-details">
            <span>Mileage: {car.mileage} km</span>
            <span>Location: {car.location}</span>
          </div>
          <p className="post-date">
            Posted: {new Date(car.createdAt).toLocaleDateString()}
          </p>
        </div>
      </Link>
    </div>
  );
}

export default CarCard;