import React, { useState, useEffect } from 'react';
import CarCard from '../components/CarCard';
import './css/CarMarket.css';

const CarMarket = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('newest');

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/cars');
        if (!response.ok) {
          throw new Error('Failed to fetch cars');
        }
        const data = await response.json();
        setCars(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
        setCars([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const filteredCars = cars.filter(car => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    
    // Check if query matches any property
    return (
      car.model?.toLowerCase().includes(query) ||
      car.company?.toLowerCase().includes(query) ||
      car.fuel_type?.toLowerCase().includes(query) ||
      car.location?.toLowerCase().includes(query) ||
      car.price.toString().includes(query) ||
      car.year.toString().includes(query) ||
      car.km.toString().includes(query) ||
      // Advanced query parsing (examples):
      query.startsWith('price:') && car.price <= parseInt(query.replace('price:', '')) ||
      query.startsWith('fuel:') && car.fuel <= parseInt(query.replace('fuel:', '')) ||
      query.startsWith('year:') && car.year === parseInt(query.replace('year:', '')) ||
      query.startsWith('km:') && car.km <= parseInt(query.replace('km:', '')) ||
      query.startsWith('under:') && car.price <= parseInt(query.replace('under:', ''))
    );
  });

  // Sort cars based on selected option
  const sortedCars = [...filteredCars].sort((a, b) => {
    switch (sortOption) {
      case 'newest': return b.year - a.year;
      case 'oldest': return a.year - b.year;
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'km-low': return a.km - b.km;
      case 'km-high': return b.km - a.km;
      default: return 0;
    }
  });

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  if (loading) {
    return <div className="loading">Loading cars...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="car-market">
      <h1>Car Market</h1>
      
      <div className="search-container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by make, model, location, price, year, fuel, km... "
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="sort-select"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="km-low">Kilometers: Low to High</option>
            <option value="km-high">Kilometers: High to Low</option>
          </select>
        </div>
        
        <div className="search-tips">
          <p>Search tips: </p>
          <ul>
            <li>Just type to search across all fields</li>
            <li>Use <code>price:10000</code> to find cars under ₹10,000</li>
            <li>Use <code>year:2020</code> to find cars from specific year</li>
            <li>Use <code>km:50000</code> to find cars under 50,000 km</li>
          </ul>
        </div>
      </div>

      {sortedCars.length === 0 ? (
  <div className="no-results">
    <img
      src="/images/nr.png" // Replace with your image URL
      alt="No results"
      className="no-results-img"
    />
    <div className="no-results-text">
      {searchQuery
        ? `No cars match "${searchQuery}". Try a different search.`
        : 'No cars available at the moment.'}
    </div>
  </div>
) : (
  <>
    <div className="results-count">
      Showing {sortedCars.length} of {cars.length} cars
      {searchQuery && ` matching "${searchQuery}"`}
    </div>
    <div className="cars-grid">
      {sortedCars.map(car => (
        <CarCard key={car._id || car.id} car={car} />
      ))}
    </div>
  </>
)}

    </div>
  );
};

export default CarMarket;