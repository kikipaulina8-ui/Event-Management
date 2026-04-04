import { Link } from 'react-router-dom';
import type { EventData } from '../types';

interface EventsProps {
  events: EventData[];
}

const categoryColors: Record<string, string> = {
  CONFERENCE: 'bg-blue-100 text-blue-700',
  COMEDY: 'bg-yellow-100 text-yellow-700',
  WORKSHOP: 'bg-purple-100 text-purple-700',
  FOOD: 'bg-orange-100 text-orange-700',
};

const Events = ({ events }: EventsProps) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">All Events</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {events.map((ev) => (
          <Link
            key={ev.id}
            to={`/event/${ev.id}`}
            className="group block rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
          >
            <img src={ev.image} alt={ev.title} className="w-full h-44 object-cover" />
            <div className="p-5">
              <span
                className={`inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3 ${
                  categoryColors[ev.category] ?? 'bg-gray-100 text-gray-600'
                }`}
              >
                {ev.category}
              </span>
              <h3 className="text-base font-bold text-gray-900 leading-snug mb-1">
                {ev.title}
              </h3>
              <p className="text-sm text-gray-400 mb-3">{ev.location}</p>
              <p className="font-black text-gray-900 text-sm">{ev.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Events;