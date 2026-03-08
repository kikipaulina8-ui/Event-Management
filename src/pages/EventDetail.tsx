import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EventDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Simulasi data event (sesuaikan dengan data Anda jika berbeda)
  const event = {
    id: id,
    name: "Tech Innovators Summit 2024",
    price: 500000,
    description: "Konferensi teknologi terbesar tahun ini.",
    image: "https://images.unsplash.com/photo-1540575861501-7ad0582373f2?q=80&w=1000&auto=format&fit=crop"
  };

  const handleCheckout = () => {
    // Navigasi ke rute checkout yang sudah kita buat di App.tsx
    navigate(`/checkout/${id}`);
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'Arial' }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: '20px', cursor: 'pointer' }}>← Kembali</button>
      
      <div style={{ display: 'flex', gap: '40px' }}>
        <img src={event.image} alt={event.name} style={{ width: '50%', borderRadius: '15px' }} />
        
        <div style={{ flex: 1 }}>
          <h1>{event.name}</h1>
          <p style={{ color: '#666', lineHeight: '1.6' }}>{event.description}</p>
          <h2 style={{ color: '#4e73df' }}>IDR {event.price.toLocaleString()}</h2>
          
          {/* TOMBOL INI YANG HARUS DIPERBAIKI */}
          <button 
            onClick={handleCheckout}
            style={{ 
              width: '100%', 
              padding: '15px', 
              backgroundColor: '#1cc88a', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              fontSize: '18px', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              marginTop: '20px'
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