import React, { useContext, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { HotelContext } from '../context/HotelContext';
import Loader from '../components/Loader';

const HotelDetails = () => {
  const { id } = useParams();
  // 🌟 We bring in addToCart from the Context here
  const { hotels, loading, error, setSelectedLocation, addToCart } = useContext(HotelContext);
  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    if (hotels.length > 0) {
      const foundHotel = hotels.find((h) => h.id.toString() === id);
      if (foundHotel) {
        setHotel(foundHotel);
        setSelectedLocation(foundHotel.location);
      }
    }
  }, [id, hotels, setSelectedLocation]);

  if (loading) return <Loader />;
  if (error) return <div className="container error">Error: {error}</div>;
  if (!hotel) return <div className="container"><h2>Loading or Not Found...</h2><Link to="/" className="btn">Go Back</Link></div>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <Link to="/" className="btn-outline">← Back to Hotels</Link>
      
      <div className="details-grid">
        <div className="details-image-wrapper">
          <img src={hotel.thumbnail} alt={hotel.name} className="details-image" />
        </div>
        
        <div className="details-info" style={{ background: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 8px 20px rgba(0,0,0,0.05)' }}>
          <h2>{hotel.name}</h2>
          <p className="location-tag">📍 {hotel.location || 'Location unavailable'}</p>
          <div className="price-tag">
            <h3>Rs {hotel.price}</h3>
            <span>/ night</span>
          </div>
          <div className="description">
            <h4>About this hotel</h4>
            <p>{hotel.description || "A wonderful place to stay!"}</p>
          </div>
          {/* 🌟 We changed the button to trigger addToCart! */}
          <button className="btn-primary" onClick={() => addToCart(hotel)}>
            Add to Bookings
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;