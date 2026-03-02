import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Tambahkan ini

const Checkout: React.FC = () => {
  const navigate = useNavigate(); // Inisialisasi navigasi
  const [timeLeft, setTimeLeft] = useState(7200);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-indigo-600 p-8 text-center text-white">
          <p className="text-xs font-bold uppercase tracking-[0.2em] mb-2 opacity-80">Payment Deadline</p>
          <h2 className="text-5xl font-mono font-bold">{formatTime(timeLeft)}</h2>
        </div>
        
        <div className="p-10">
          <h3 className="text-xl font-bold mb-6">Order Summary</h3>
          <div className="flex justify-between py-4 border-b border-gray-50">
            <span className="text-gray-500">Total Payment</span>
            <span className="text-2xl font-black text-indigo-600">Rp 250.000</span>
          </div>

          <div className="mt-8 p-6 bg-indigo-50 rounded-2xl border border-indigo-100 mb-10">
            <p className="text-sm text-indigo-800 font-medium">Please transfer to:</p>
            <p className="text-lg font-black text-indigo-900 mt-1">BCA 8830-1234-5678</p>
          </div>

          {/* TOMBOL INI SEKARANG AKAN MEMBAWAMU KE DASHBOARD */}
          <button 
            onClick={() => {
              alert('Payment proof uploaded! Redirecting to Dashboard...');
              navigate('/dashboard'); // Pindah ke Dashboard
            }}
            className="w-full bg-gray-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-black transition-all shadow-xl"
          >
            Confirm & Submit Proof
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;