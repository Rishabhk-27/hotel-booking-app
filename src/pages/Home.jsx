import React, { useContext } from 'react';
import { HotelContext } from '../context/HotelContext';
import HotelCard from '../components/HotelCard';
import Loader from '../components/Loader';

const Home = () => {
  // Grab our global states from the Context
  const { hotels, loading, error, selectedLocation, setSelectedLocation } = useContext(HotelContext);

  if (loading) return <Loader />;
  if (error) return <div className="container error">Error: {error}</div>;

  const uniqueLocations = ['All', ...new Set(hotels.map(hotel => hotel.location).filter(Boolean))];
  
  const filteredHotels = selectedLocation === 'All' 
    ? hotels 
    : hotels.filter(hotel => hotel.location === selectedLocation);

  const heroImages = hotels.slice(0, 5).map(h => h.thumbnail);

  return (
    <div className="home-wrapper">
      
      {/* 1. TOP HERO SECTION */}
      <div className="hero-slider-section">
        <div className="hero-images-container">
          {heroImages.map((img, index) => (
            <div 
              key={index} className="hero-slide" 
              style={{ backgroundImage: `url(${img})`, animationDelay: `${index * 4}s` }}
            ></div>
          ))}
        </div>
        <div className="hero-overlay">
          <h1>Welcome To RK HOTELS</h1>
        </div>
      </div>

      {/* 2. CIRCULAR LOCATION BUTTONS */}
      <div className="container">
        <div className="location-filters">
          {uniqueLocations.map((location, index) => (
            <button 
              key={index} 
              className={`circle-btn ${selectedLocation === location ? 'active' : ''}`}
              onClick={() => setSelectedLocation(location)}
            >
              {location}
            </button>
          ))}
        </div>
      </div>

      {/* 3. SCROLLING TRACK */}
      <div className="carousel-container" style={{ background: 'transparent' }}>
        <div className="carousel-track">
          {hotels.map((hotel) => (
            <img key={`img-${hotel.id}`} src={hotel.thumbnail} alt={hotel.name} className="carousel-img" />
          ))}
          {hotels.map((hotel) => (
            <img key={`img-dup-${hotel.id}`} src={hotel.thumbnail} alt={hotel.name} className="carousel-img" />
          ))}
        </div>
      </div>

      {/* 4. FILTERED HOTELS (Background color removed so the global body color shines through!) */}
      <div className="filtered-hotels-section" style={{ padding: '50px 0 80px 0', minHeight: '50vh' }}>
        <div className="container">
          <h2 className="section-title">
            {selectedLocation === 'All' ? 'All Destinations' : `Stays in ${selectedLocation}`}
          </h2>
          <div className="hotel-grid">
            {filteredHotels.length > 0 ? (
              filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))
            ) : (
              <p>No hotels found for this location.</p>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;