import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import EventList from './pages/EventList';
import EventDetail from './pages/EventDetail';
import Checkout from './pages/Checkout';
import CreateEvent from './pages/CreateEvent';
import OrganizerDashboard from './pages/OrganizerDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import type { EventData } from './types';

const INITIAL_EVENTS: EventData[] = [
  {
    id: 1,
    title: 'Tech Innovators 2024',
    date: { month: 'NOV', day: '15' },
    category: 'CONFERENCE',
    price: 'Rp 250.000',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
    location: 'Jakarta Convention Center',
    description: 'A premier technology conference bringing together innovators from across the region.',
  },
  {
    id: 2,
    title: 'Standup Comedy Night',
    date: { month: 'DEC', day: '05' },
    category: 'COMEDY',
    price: 'Rp 500.000',
    image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800',
    location: 'Jakarta Hall',
    description: 'An evening of laughter with top stand-up comedians performing live.',
  },
  {
    id: 3,
    title: 'UI/UX Masterclass',
    date: { month: 'AUG', day: '20' },
    category: 'WORKSHOP',
    price: 'Free',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800',
    location: 'Virtual Event',
    description: 'Master modern UI/UX design principles with industry-leading designers.',
  },
  {
    id: 4,
    title: 'Jakarta Culinary Fest',
    date: { month: 'SEP', day: '10' },
    category: 'FOOD',
    price: 'Rp 50.000',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
    location: 'Senayan Park',
    description: 'Explore incredible flavors and culinary traditions from across Indonesia.',
  },
];

const App = () => {
  const [events, setEvents] = useState<EventData[]>(INITIAL_EVENTS);

  const handleAddEvent = (newEvent: EventData) => {
    setEvents((prev) => [...prev, newEvent]);
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<EventList events={events} />} />
        <Route path="/events" element={<EventList events={events} />} />
        <Route path="/event/:id" element={<EventDetail events={events} />} />
        <Route path="/checkout/:id" element={<Checkout events={events} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<OrganizerDashboard />} />
          <Route path="/create-event" element={<CreateEvent onAddEvent={handleAddEvent} />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;