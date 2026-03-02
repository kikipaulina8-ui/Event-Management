import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Events: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [displayTerm, setDisplayTerm] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchTerm(displayTerm);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [displayTerm]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Upcoming Events
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500">
            Explore and join the most exciting events around you.
          </p>
        </div>

        <div className="max-w-xl mx-auto mb-16">
          <div className="relative group">
            <input
              type="text"
              value={displayTerm}
              onChange={(e) => setDisplayTerm(e.target.value)}
              placeholder="Search by name, location, or category..."
              className="block w-full border-gray-200 rounded-2xl shadow-sm py-4 px-6 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-white"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-4">
              <span className="text-xs font-medium text-gray-400">
                {displayTerm !== searchTerm ? 'Typing...' : 'Ready'}
              </span>
            </div>
          </div>
          {searchTerm && (
            <p className="mt-2 text-sm text-gray-500 text-center">
              Showing results for: <span className="font-semibold text-indigo-600">"{searchTerm}"</span>
            </p>
          )}
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-48 bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400 font-medium italic">Tech Event Header</span>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <span className="text-indigo-600 text-xs font-bold uppercase tracking-widest">Conference</span>
                <span className="text-gray-500 text-xs">Jakarta, ID</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Tech Innovators 2024</h3>
              <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                Join the biggest tech gathering of the year and meet industry leaders.
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-400 font-medium">Starting from</p>
                  <p className="text-lg font-bold text-gray-900">Rp 250.000</p>
                </div>
                <Link 
                  to="/event/1" 
                  className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;