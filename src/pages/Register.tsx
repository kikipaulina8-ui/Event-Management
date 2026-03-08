import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [referral, setReferral] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Registrasi Berhasil! " + (referral ? "Bonus poin referral diaktifkan." : ""));
    navigate('/login');
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Join EventGate</h2>
      <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="Nama Lengkap" required style={inputStyle} />
        <input type="email" placeholder="Email" required style={inputStyle} />
        <input type="password" placeholder="Password" required style={inputStyle} />
        
        {/* INPUT REFERRAL - SYARAT POIN TUGAS */}
        <div style={{ backgroundColor: '#f0f7ff', padding: '15px', borderRadius: '10px', border: '1px dashed #007bff' }}>
          <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#007bff' }}>KODE REFERRAL (OPSIONAL)</label>
          <input 
            type="text" 
            placeholder="Contoh: UNTUNG123" 
            value={referral}
            onChange={(e) => setReferral(e.target.value)}
            style={{ ...inputStyle, border: '1px solid #b3d7ff', marginTop: '5px' }} 
          />
        </div>

        <button type="submit" style={btnStyle}>Daftar Sekarang</button>
      </form>
    </div>
  );
};

const containerStyle = { maxWidth: '400px', margin: '80px auto', padding: '30px', border: '1px solid #eee', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' };
const inputStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #ddd', width: '100%' };
const btnStyle = { padding: '14px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };

export default Register;