import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute: React.FC = () => {
  // Mengecek apakah ada status "isLoggedIn" di browser
  const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";

  // Jika tidak ada akses, tendang ke halaman Login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Jika ada akses, izinkan masuk ke halaman yang dituju
  return <Outlet />;
};

export default ProtectedRoute;