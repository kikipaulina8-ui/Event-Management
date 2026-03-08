import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticketQty, setTicketQty] = useState(1);
  const pricePerTicket = 500000; 

  const handlePayment = () => {
    alert("Terima kasih! Pesanan Anda sedang diproses. Silakan cek dashboard untuk status pembayaran.");
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '30px', border: '1px solid #eee', borderRadius: '15px', fontFamily: 'Arial' }}>
      <h2>Checkout Event #{id}</h2>
      <hr />
      <div style={{ margin: '20px 0' }}>
        <p><strong>Harga Tiket:</strong> IDR {pricePerTicket.toLocaleString()}</p>
        <label><strong>Jumlah Tiket:</strong> </label>
        <input 
          type="number" 
          value={ticketQty} 
          onChange={(e) => setTicketQty(Number(e.target.value))}
          style={{ padding: '5px', width: '50px' }}
          min="1"
        />
      </div>
      <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '10px' }}>
        <h3>Total Bayar: IDR {(ticketQty * pricePerTicket).toLocaleString()}</h3>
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