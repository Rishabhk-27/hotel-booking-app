import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Loader from './components/Loader';

const Home = lazy(() => import('./pages/Home'));
const HotelDetails = lazy(() => import('./pages/HotelDetails'));
const Cart = lazy(() => import('./pages/Cart')); // 🌟 Added Cart Import

function App() {
  return (
    <Router>
      <Navbar />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hotel/:id" element={<HotelDetails />} />
          <Route path="/cart" element={<Cart />} /> {/* 🌟 Added Cart Route */}
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;