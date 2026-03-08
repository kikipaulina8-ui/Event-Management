import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // MEMBUAT KUNCI AKSES: Disimpan di browser
    localStorage.setItem("isLoggedIn", "true");
    alert("Login Berhasil! Anda sekarang punya akses ke Dashboard.");
    navigate('/dashboard');
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center' }}>Login</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        <input type="email" placeholder="Email" required style={inputStyle} />
        <input type="password" placeholder="Password" required style={inputStyle} />
        <button type="submit" style={{ ...btnStyle, backgroundColor: '#28a745' }}>Login</button>
      </form>
      <p style={{ marginTop: '15px', fontSize: '14px', textAlign: 'center' }}>
        Belum punya akun? <span onClick={() => navigate('/register')} style={{ color: 'blue', cursor: 'pointer' }}>Daftar</span>
      </p>
    </div>
  );
};

// Gunakan style yang sama dengan Register
const containerStyle = { maxWidth: '400px', margin: '100px auto', padding: '30px', border: '1px solid #eee', borderRadius: '16px' };
const inputStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #ddd' };
const btnStyle = { padding: '14px', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };

export default Login;