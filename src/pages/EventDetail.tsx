import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const EventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [ticketCount, setTicketCount] = useState(1);

  const eventData = {
    title: "Tech Innovators Conference 2024",
    price: 250000,
    availableSeats: 50
  };

  const totalPrice = eventData.price * ticketCount;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="md:flex">
          {/* Bagian Kiri: Gambar & Info */}
          <div className="md:w-2/3 p-8 border-r border-gray-100">
            <div className="h-64 bg-indigo-100 rounded-2xl mb-6 flex items-center justify-center">
              <span className="text-indigo-400 font-black text-2xl">EVENT BANNER</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900 mb-4">{eventData.title}</h1>
            <p className="text-gray-600 leading-relaxed">
              Experience the future of technology at this exclusive event. Network with professionals and learn from the best in the industry.
            </p>
          </div>

          {/* Bagian Kanan: Tiket & Tombol Buy */}
          <div className="md:w-1/3 p-8 bg-gray-50/50">
            <h3 className="text-lg font-bold mb-6">Select Tickets</h3>
            
            <div className="flex items-center justify-between mb-8 p-4 bg-white rounded-2xl shadow-sm">
              <span className="font-bold text-gray-700">Qty</span>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                  className="w-8 h-8 rounded-lg bg-gray-200 font-bold"
                >-</button>
                <span className="font-black">{ticketCount}</span>
                <button 
                  onClick={() => setTicketCount(Math.min(eventData.availableSeats, ticketCount + 1))}
                  className="w-8 h-8 rounded-lg bg-gray-200 font-bold"
                >+</button>
              </div>
            </div>

            <div className="mb-8">
              <p className="text-xs font-bold text-gray-400 uppercase mb-1">Total Payment</p>
              <p className="text-2xl font-black text-indigo-600">Rp {totalPrice.toLocaleString()}</p>
            </div>

            {/* TOMBOL UTAMA - PASTIKAN MENGGUNAKAN <Link> */}
            <Link 
              to="/checkout"
              className="block w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-center hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              Buy Tickets Now
            </Link>
            
            <p className="text-center text-[10px] text-gray-400 mt-4 font-bold uppercase tracking-widest">
              Verified by EventGate
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;