import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { EventData } from '../types';

interface EventListProps {
  events: EventData[];
}

const categoryColors: Record<string, string> = {
  CONFERENCE: 'bg-blue-100 text-blue-700',
  COMEDY: 'bg-yellow-100 text-yellow-700',
  WORKSHOP: 'bg-purple-100 text-purple-700',
  FOOD: 'bg-orange-100 text-orange-700',
};

const EventList = ({ events }: EventListProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const filteredEvents = events.filter(
    (event) =>
      event.title.toLowerCase().includes(debouncedTerm.toLowerCase()) ||
      event.category.toLowerCase().includes(debouncedTerm.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#0f172a] text-white py-24 px-6 text-center">
        <h1 className="text-5xl font-extrabold mb-4 leading-tight">
          Find Your Next{' '}
          <span className="text-indigo-400">Adventure</span>
        </h1>
        <p className="text-slate-400 text-lg mb-10 font-medium">
          Discover events, workshops, concerts and more near you
        </p>

        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-xl pointer-events-none">🔍</span>
            <input
              type="text"
              placeholder="Search events..."
              className="w-full py-4 pl-14 pr-36 rounded-full text-gray-900 text-base outline-none focus:ring-4 focus:ring-indigo-500/50 shadow-lg bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-2.5 rounded-full font-semibold transition-all text-sm">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">Popular Events</h2>

        {filteredEvents.length === 0 ? (
          <div className="text-center py-24 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-xl text-gray-400 font-medium">
              No events found for &ldquo;{debouncedTerm}&rdquo;
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredEvents.map((event) => (
              <Link
                key={event.id}
                to={`/event/${event.id}`}
                className="group block rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
              >
                <div className="relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-white rounded-xl px-3 py-1.5 text-center shadow-md">
                    <p className="text-[10px] font-bold text-indigo-600 uppercase leading-none">
                      {event.date.month}
                    </p>
                    <p className="text-lg font-black text-gray-900 leading-tight">{event.date.day}</p>
                  </div>
                </div>

                <div className="p-5">
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3 ${
                      categoryColors[event.category] ?? 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {event.category}
                  </span>
                  <h3 className="text-base font-bold text-gray-900 leading-snug mb-1 group-hover:text-indigo-600 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-3 truncate">{event.location}</p>
                  <p className="font-black text-gray-900 text-sm">
                    {event.price === 'Free' ? (
                      <span className="text-emerald-600">Free</span>
                    ) : (
                      event.price
                    )}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventList;