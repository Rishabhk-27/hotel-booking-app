import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HotelContext } from '../context/HotelContext';

const Cart = () => {
  const { cart, removeFromCart, clearCart, setSelectedLocation } = useContext(HotelContext);
  
  // 🌟 NEW: A React state to track if you just paid!
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  useEffect(() => {
    setSelectedLocation('All');
  }, [setSelectedLocation]);

  const totalPrice = cart.reduce((total, hotel) => total + parseFloat(hotel.price || 0), 0).toFixed(2);

  // 🌟 THE FIX: No more browser alerts!
  const handleCheckout = () => {
    clearCart(); // 1. React instantly erases the cart in the background
    setCheckoutSuccess(true); // 2. React switches the screen to the Success message
  };

  // 🌟 NEW: The Success Screen that shows AFTER you click checkout
  if (checkoutSuccess) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 20px', minHeight: '70vh' }}>
        <h1 style={{ color: '#28a745', fontSize: '3rem', marginBottom: '20px' }}>🎉 Booking Confirmed!</h1>
        <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '30px' }}>
          Thank you for choosing RK Hotels. Your payment was successful and your cart has been cleared.
        </p>
        <Link to="/" className="btn-primary" style={{ textDecoration: 'none', padding: '12px 25px' }}>
          Book Another Stay
        </Link>
      </div>
    );
  }

  // If you haven't checked out yet, show the normal cart:
  return (
    <div className="container" style={{ padding: '40px 20px', minHeight: '70vh' }}>
      <h2 style={{ marginBottom: '30px', fontSize: '2.5rem' }}>My Bookings</h2>

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <h3>Your cart is empty!</h3>
          <p style={{ marginBottom: '20px', color: '#666' }}>Looks like you haven't booked any stays yet.</p>
          <Link to="/" className="btn-primary" style={{ textDecoration: 'none', padding: '10px 20px' }}>Explore Hotels</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((hotel) => (
              <div key={hotel.id} className="cart-item">
                <img src={hotel.thumbnail} alt={hotel.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h3>{hotel.name}</h3>
                  <p>📍 {hotel.location}</p>
                  <h4 className="cart-item-price">Rs {hotel.price} / night</h4>
                </div>
                <button className="btn-remove" onClick={() => removeFromCart(hotel.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Booking Summary</h3>
            <div className="summary-row">
              <span>Total Stays:</span>
              <span>{cart.length}</span>
            </div>
            <div className="summary-row total">
              <span>Total Cost:</span>
              <span>Rs {totalPrice}</span>
            </div>
            
            {/* The button that triggers our new flawless checkout */}
            <button className="btn-primary" style={{ width: '100%', marginTop: '20px' }} onClick={handleCheckout}>
              Confirm & Checkout
            </button>
            
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;