import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { EventData } from '../App';

interface CheckoutProps {
  events: EventData[];
}

const Checkout: React.FC<CheckoutProps> = ({ events }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticketQty, setTicketQty] = useState(1);

  const selectedEvent = events.find(e => e.id.toString() === id);
  if (!selectedEvent) return <div className="p-10 text-center">Event not found</div>;

  // Ubah string Rp 500.000 menjadi angka agar bisa dikalikan kuantitas
  const numericPrice = selectedEvent.price === "Free"
    ? 0
    : parseInt(selectedEvent.price.replace(/\D/g, ""));

  const handlePayment = () => {
    alert("Terima kasih! Pesanan tiket " + selectedEvent.title + " Anda sedang diproses.");
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '30px', border: '1px solid #eee', borderRadius: '15px', fontFamily: 'Arial' }}>
      <h2>Checkout Event: {selectedEvent.title}</h2>
      <hr style={{ margin: '15px 0' }} />
      <div style={{ margin: '20px 0' }}>
        <p><strong>Harga Tiket:</strong> {selectedEvent.price}</p>
        <label><strong>Jumlah Tiket:</strong> </label>
        <input
          type="number"
          value={ticketQty}
          onChange={(e) => setTicketQty(Math.max(1, Number(e.target.value)))}
          style={{ padding: '5px', width: '60px', marginLeft: '10px' }}
          min="1"
        />
      </div>
      <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '10px' }}>
        <h3>Total Bayar: IDR {(ticketQty * numericPrice).toLocaleString('id-ID')}</h3>
      </div>
      <button
        onClick={handlePayment}
        style={{ width: '100%', padding: '15px', backgroundColor: '#1cc88a', color: 'white', border: 'none', borderRadius: '8px', marginTop: '20px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        Konfirmasi & Bayar Sekarang
      </button>
    </div>
  );
};
export default Checkout;
