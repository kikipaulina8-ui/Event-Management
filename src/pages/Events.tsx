import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import type { EventData } from "../App";
interface EventsProps {
  events: EventData[];
}
export default function Events({ events }: EventsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-slate-900 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-8 tracking-tight">
            Find Your Next <span className="text-indigo-500">Adventure</span>
          </h1>

          <div className="bg-white p-2 rounded-full flex items-center shadow-lg max-w-2xl mx-auto">
            <div className="pl-4 text-gray-400">
              <Search size={20} />
            </div>
            <input
              type="text"
              placeholder="Search events..."
              className="flex-1 w-full outline-none px-4 py-2 text-gray-700 bg-transparent font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-2.5 rounded-full font-bold transition-colors">
              Search
            </button>
          </div>
        </div>
      </section>
      {/* Popular Events Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">
          Popular Events
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white rounded-xl shadow-sm text-center px-3 py-1.5 min-w-12.5">
                  <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
                    {event.date.month}
                  </div>
                  <div className="text-lg font-black text-slate-900 leading-none mt-0.5">
                    {event.date.day}
                  </div>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">
                  {event.category}
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-4 line-clamp-2 leading-snug">
                  {event.title}
                </h3>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                  <span className="font-bold text-slate-900">
                    {event.price}
                  </span>
                  <Link
                    to={`/event/${event.id}`}
                    className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors"
                  >
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
