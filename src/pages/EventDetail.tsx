import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { EventData } from '../App';
interface EventDetailProps {
  events: EventData[];
}
const EventDetail: React.FC<EventDetailProps> = ({ events }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  // Cari event yang cocok dengan ID pada URL
  const selectedEvent = events.find(e => e.id.toString() === id);
  if (!selectedEvent) return <div className="p-10 text-center">Event not found</div>;
  const handleCheckout = () => {
    navigate(`/checkout/${id}`);
  };
  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'Arial' }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: '20px', cursor: 'pointer' }}>← Kembali</button>

      <div style={{ display: 'flex', gap: '40px' }}>
        <img src={selectedEvent.image} alt={selectedEvent.title} style={{ width: '50%', borderRadius: '15px' }} />

        <div style={{ flex: 1 }}>
          <h1 style={{ marginBottom: '10px' }}>{selectedEvent.title}</h1>
          <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '20px' }}>{selectedEvent.description}</p>
          <div style={{ padding: '4px 12px', background: '#eceff1', display: 'inline-block', borderRadius: '4px', marginBottom: '10px', fontSize: '14px', fontWeight: 'bold' }}>
            Kategori: {selectedEvent.category} • Lokasi: {selectedEvent.location || 'TBA'}
          </div>
          <h2 style={{ color: '#4e73df', marginTop: '10px' }}>{selectedEvent.price}</h2>

          <button
            onClick={handleCheckout}
            style={{
              width: '100%', padding: '15px', backgroundColor: '#1cc88a', color: 'white',
              border: 'none', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold',
              cursor: 'pointer', marginTop: '20px'
            }}
          >
            Checkout Now
          </button>
        </div>
      </div>
    </div>
  );
};
export default EventDetail;