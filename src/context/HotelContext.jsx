import React, { createContext, useState, useEffect } from 'react';

export const HotelContext = createContext();

export const HotelProvider = ({ children }) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState('All');

  const [cart, setCart] = useState([]);

  const addToCart = (hotel) => {
    const isAlreadyInCart = cart.find((item) => item.id === hotel.id);
    if (isAlreadyInCart) {
      alert(`${hotel.name} is already in your bookings!`);
    } else {
      setCart([...cart, hotel]);
      alert(`Success! ${hotel.name} was added to your bookings.`);
    }
  };

  const removeFromCart = (hotelId) => {
    setCart(cart.filter((item) => item.id !== hotelId));
  };

  // 🌟 NEW: Function to completely empty the cart after checkout
  const clearCart = () => {
    setCart([]);
  };

  const beautifulColors = [
    '#ffffff', '#e6f2ff', '#ffe6e6', '#e6ffe6',
    '#fff5cc', '#f2e6ff', '#ffe6f2', '#e6ffff'
  ];

  const getDynamicBg = (loc) => {
    if (loc === 'All') return '#f8f9fa'; 
    let hash = 0;
    if (loc) {
      for (let i = 0; i < loc.length; i++) {
        hash += loc.charCodeAt(i);
      }
    }
    return beautifulColors[(hash % (beautifulColors.length - 1)) + 1];
  };

  useEffect(() => {
    const appBackground = getDynamicBg(selectedLocation);
    document.body.style.backgroundColor = appBackground;
    document.body.style.transition = 'background-color 0.8s ease-in-out';
  }, [selectedLocation]);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await fetch('https://demohotelsapi.pythonanywhere.com/hotels/');
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        
        let hotelList = [];
        if (Array.isArray(data)) hotelList = data;
        else if (data.results) hotelList = data.results;
        else if (data.data) hotelList = data.data;

        setHotels(hotelList);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  return (
    <HotelContext.Provider value={{ 
      hotels, loading, error, 
      selectedLocation, setSelectedLocation,
      cart, addToCart, removeFromCart, clearCart // 🌟 Added clearCart to the exports
    }}>
      {children}
    </HotelContext.Provider>
  );
};