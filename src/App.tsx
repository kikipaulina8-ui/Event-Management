import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom'; // Tambahkan useLocation

import Navbar from './components/Navbar';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import OrganizerDashboard from './pages/OrganizerDashboard'; 
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Login from './pages/Login';

function App() {
  const location = useLocation();
  
  const hideNavbar = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {!hideNavbar && <Navbar />} 
      
      <Routes>
        <Route path="/" element={<Events />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/event/:id" element={<EventDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/dashboard" element={<OrganizerDashboard />} />
      </Routes>
    </div>
  );
}

export default App;
