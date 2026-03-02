import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-black text-indigo-600 tracking-tighter">
              EventGate<span className="text-gray-900">.</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-bold text-gray-600 hover:text-indigo-600 transition-colors">Find Events</Link>
            <Link to="/dashboard" className="text-sm font-bold text-gray-600 hover:text-indigo-600 transition-colors">Dashboard</Link>
            <div className="h-4 w-[1px] bg-gray-200"></div>
            <Link to="/login" className="text-sm font-bold text-gray-900 hover:text-indigo-600 transition-colors">Sign In</Link>
            <Link to="/register" className="bg-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100">
              Join Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;