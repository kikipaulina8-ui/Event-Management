import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { EventData } from '../types';

interface EventListProps {
  events: EventData[];
}

const categoryColors: Record<string, string> = {
  CONFERENCE: 'bg-blue-100 text-blue-700 border-blue-200',
  CONCERT: 'bg-rose-100 text-rose-700 border-rose-200',
  WORKSHOP: 'bg-amber-100 text-amber-700 border-amber-200',
  FESTIVAL: 'bg-purple-100 text-purple-700 border-purple-200',
  MEETUP: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  OTHER: 'bg-slate-100 text-slate-700 border-slate-200',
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
      event.name.toLowerCase().includes(debouncedTerm.toLowerCase()) ||
      event.eventType.toLowerCase().includes(debouncedTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(debouncedTerm.toLowerCase()),
  );

  const getEventDate = (dateStr: string | Date) => {
    const d = new Date(dateStr);
    return {
      month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
      day: d.getDate().toString().padStart(2, '0'),
    };
  };

  const formatPrice = (price: number | string) => {
    const num = typeof price === 'string' ? parseInt(price, 10) : price;
    if (isNaN(num) || num === 0) return <span className="text-emerald-600 font-bold uppercase text-[10px]">Free</span>;
    return <span className="text-slate-900 font-black tracking-tight">Rp {num.toLocaleString('id-ID')}</span>;
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="bg-[#0f172a] text-white py-28 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-500 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight tracking-tight">
            Discover What&apos;s <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-rose-400">Next.</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
            Join thousands of people discovering incredible events, workshops, and festivals in your city.
          </p>

          <div className="max-w-xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-rose-500 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition-opacity"></div>
              <div className="relative flex bg-white rounded-2xl overflow-hidden shadow-2xl">
                <div className="flex items-center pl-6 text-slate-400">
                  <span className="text-xl">🔍</span>
                </div>
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="w-full py-5 px-4 text-slate-900 outline-none font-medium placeholder:text-slate-400"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-5 font-bold transition-all whitespace-nowrap">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-20 px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-2">Featured Events</h2>
            <div className="h-1 w-20 bg-indigo-600 rounded-full"></div>
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-slate-200">
            <div className="text-6xl mb-6 opacity-20">🍃</div>
            <p className="text-xl text-slate-400 font-bold">
              No results found for &ldquo;{debouncedTerm}&rdquo;
            </p>
            <button 
              onClick={() => setSearchTerm('')}
              className="mt-6 text-indigo-600 font-bold hover:underline"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {filteredEvents.map((event) => {
              const { month, day } = getEventDate(event.date);
              return (
                <Link
                  key={event.id}
                  to={`/event/${event.id}`}
                  className="group flex flex-col bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={event.image || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800'}
                      alt={event.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800';
                      }}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-2xl p-2.5 text-center shadow-xl min-w-[54px]">
                      <p className="text-[10px] font-black text-indigo-600 uppercase tracking-tighter leading-none mb-0.5">
                        {month}
                      </p>
                      <p className="text-xl font-black text-slate-900 leading-none">{day}</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>

                  <div className="p-7 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-4">
                      <span
                        className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg border ${
                          categoryColors[event.eventType] ?? 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {event.eventType}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-black text-slate-900 leading-tight mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2 min-h-[3.5rem]">
                      {event.name}
                    </h3>
                    
                    <div className="flex items-center text-slate-400 text-sm font-medium mb-6">
                      <span className="mr-1.5 opacity-60">📍</span>
                      <span className="truncate">{event.location}</span>
                    </div>
                    
                    <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none mb-1">Price</span>
                        {formatPrice(event.eventPrice)}
                      </div>
                      <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">
                        →
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventList;