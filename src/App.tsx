import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import OrganizerDashboard from './pages/OrganizerDashboard';
import CreateEvent from './pages/CreateEvent';

// Tipe data untuk Event kita
export interface EventData {
  id: number;
  title: string;
  date: { month: string; day: string };
  category: string;
  price: string;
  image: string;
  location?: string;
  description?: string;
}

const ProtectedRoute: React.FC = () => {
  const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

const App: React.FC = () => {
  // Ini adalah "Gudang Data" utama kita
  const [events, setEvents] = useState<EventData[]>([
    {
      id: 1,
      title: "Tech Innovators 2024",
      date: { month: "NOV", day: "15" },
      category: "CONFERENCE",
      price: "Rp 250.000",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
      location: "Jakarta Convention Center",
      description: "Bergabunglah dengan konferensi teknologi terbesar tahun ini. Pelajari AI, Web3, dan inovasi masa depan."
    },
    {
      id: 2,
      title: "Standup Comedy Night",
      date: { month: "DEC", day: "05" },
      category: "COMEDY",
      price: "Rp 500.000",
      image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800&q=80",
      location: "Usmar Ismail Hall, Jakarta",
      description: "Satu malam penuh tawa bersama komika-komika papan atas Indonesia."
    },
    {
      id: 3,
      title: "UI/UX Masterclass",
      date: { month: "AUG", day: "20" },
      category: "WORKSHOP",
      price: "Free",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
      location: "Bandung Digital Valley",
      description: "Pelajari cara membuat antarmuka pengguna yang menawan dan responsif."
    },
    {
      id: 4,
      title: "Jakarta Culinary Fest",
      date: { month: "SEP", day: "10" },
      category: "FOOD",
      price: "Rp 50.000",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
      location: "Taman Menteng, Jakarta",
      description: "Festival makanan terbesar dengan lebih dari 100 tenant kuliner lokal dan internasional."
    },
  ]);

  // Fungsi untuk menambah event baru dari CreateEvent.tsx
  const handleAddEvent = (newEvent: EventData) => {
    setEvents([newEvent, ...events]);
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Kita mengirim data events ke halaman Events */}
        <Route path="/" element={<Events events={events} />} />
        
        {/* Kita mengirim data events ke EventDetail agar dia tahu detail dari event yang diklik */}
        <Route path="/event/:id" element={<EventDetail events={events} />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Checkout juga butuh tau event mana yang mau dibeli */}
        <Route path="/checkout/:id" element={<Checkout events={events} />} />
        
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<OrganizerDashboard />} />
          
          {/* Kita berikan fungsi tambah event ke halaman CreateEvent */}
          <Route path="/create-event" element={<CreateEvent onAddEvent={handleAddEvent} />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
