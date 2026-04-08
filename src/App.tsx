import { useState, useEffect } from 'react';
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
import api from './api/axiosClient';

const EVENT_TYPES: EventData['eventType'][] = [
  'CONFERENCE',
  'WORKSHOP',
  'MEETUP',
  'CONCERT',
  'FESTIVAL',
  'OTHER',
];

function normalizeApiEvent(raw: Record<string, unknown>): EventData {
  const typeRaw = String(raw.eventType ?? 'OTHER');
  const eventType = EVENT_TYPES.includes(typeRaw as EventData['eventType'])
    ? (typeRaw as EventData['eventType'])
    : 'OTHER';

  const priceRaw = raw.eventPrice;
  const eventPrice =
    typeof priceRaw === 'bigint'
      ? Number(priceRaw)
      : typeof priceRaw === 'string' || typeof priceRaw === 'number'
        ? Number(priceRaw)
        : 0;

  return {
    id: Number(raw.id),
    name: String(raw.name ?? ''),
    description: String(raw.description ?? ''),
    date: (raw.date as string) || new Date().toISOString(),
    location: String(raw.location ?? ''),
    image: raw.image != null ? String(raw.image) : null,
    eventType,
    eventPaid: Boolean(raw.eventPaid),
    eventPrice: Number.isFinite(eventPrice) ? eventPrice : 0,
    capacity: raw.capacity != null ? Number(raw.capacity) : undefined,
    rating: raw.rating != null ? Number(raw.rating) : undefined,
  };
}

const App = () => {
  const [events, setEvents] = useState<EventData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get('/event/list');
        const body = response.data as { data?: unknown };
        const rawList = body?.data;
        const list = Array.isArray(rawList) ? rawList : [];
        setEvents(list.map((item) => normalizeApiEvent(item as Record<string, unknown>)));
      } catch (err) {
        console.error('Failed to fetch events:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<EventList events={events} />} />
        <Route path="/events" element={<EventList events={events} />} />
        <Route path="/event/:id" element={<EventDetail events={events} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/checkout/:id" element={<Checkout events={events} />} />
          <Route path="/dashboard" element={<OrganizerDashboard />} />
          <Route path="/create-event" element={<CreateEvent />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;