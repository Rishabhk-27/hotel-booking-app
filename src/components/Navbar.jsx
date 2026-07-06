import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { HotelContext } from '../context/HotelContext';

const Navbar = () => {
  // 🌟 Grab the cart from Context to count how many items are in it
  const { cart, setSelectedLocation } = useContext(HotelContext);

  return (
    <nav className="navbar">
      <div className="nav-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Clicking the logo takes you home and resets the background to 'All' */}
        <Link to="/" className="logo" onClick={() => setSelectedLocation('All')}>
          /RK Hotels/
        </Link>
        
        {/* 🌟 The New Cart Link 🌟 */}
        <Link to="/cart" className="cart-link">
          🛒 My Bookings <span className="cart-badge">{cart.length}</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;