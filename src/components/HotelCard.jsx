import React from 'react';
import { Link } from 'react-router-dom';

const HotelCard = ({ hotel }) => {
  return (
    <div className="hotel-card">
      {/* We changed this line to use hotel.thumbnail! */}
      <img src={hotel.thumbnail} alt={hotel.name} className="hotel-image" />
      
      <div className="hotel-info">
        <h3>{hotel.name}</h3>
        <p>Location: {hotel.location || 'Location unavailable'}</p>
        <p className="price">Rs {hotel.price} / night</p>
        <Link to={`/hotel/${hotel.id}`} className="btn">View Details</Link>
      </div>
    </div>
  );
};

export default HotelCard;